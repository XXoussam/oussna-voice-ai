import json
import logging
import os
import re

from dotenv import load_dotenv
from livekit import api
from livekit.agents import (
    NOT_GIVEN,
    Agent,
    AgentFalseInterruptionEvent,
    AgentSession,
    JobContext,
    JobProcess,
    MetricsCollectedEvent,
    RoomInputOptions,
    RunContext,
    WorkerOptions,
    cli,
    metrics,
)
from livekit.agents.llm import function_tool
from livekit.plugins import cartesia, deepgram, noise_cancellation, openai, silero
from livekit.plugins.turn_detector.multilingual import MultilingualModel

from prompt import AGENT_INSTRUCTIONS

logger = logging.getLogger("agent")

# Load local secrets for dev runs
load_dotenv(".env.local")


def _normalize_phone_number(value: str) -> str | None:
    cleaned = re.sub(r"[^\d+]", "", value.strip())
    if cleaned.startswith("00"):
        cleaned = f"+{cleaned[2:]}"
    if cleaned and not cleaned.startswith("+"):
        cleaned = f"+{cleaned}"
    if re.fullmatch(r"\+[1-9]\d{6,14}", cleaned):
        return cleaned
    return None


def _extract_phone_number(job_metadata: str | None) -> str | None:
    """Accept JSON metadata like {"phone_number":"+1..."} and common loose formats."""
    if not job_metadata:
        return None

    try:
        parsed = json.loads(job_metadata)
    except json.JSONDecodeError:
        # Handles metadata like {phone_number:+337...}
        matched = re.search(r"phone_number\s*[:=]\s*([+0-9][0-9()\-\s]*)", job_metadata)
        if matched:
            return _normalize_phone_number(matched.group(1))
        return _normalize_phone_number(job_metadata)

    if isinstance(parsed, dict):
        phone_number = parsed.get("phone_number")
        if isinstance(phone_number, str):
            return _normalize_phone_number(phone_number)
        return None

    if isinstance(parsed, str):
        return _normalize_phone_number(parsed)

    return None


class Assistant(Agent):
    def __init__(self) -> None:
        super().__init__(instructions=AGENT_INSTRUCTIONS)

    @function_tool
    async def lookup_weather(self, context: RunContext, location: str):
        """Use this tool to look up current weather information in the given location.

        If the location is not supported by the weather service, tell the user the location's weather is unavailable.

        Args:
            location: The location to look up weather information for, for example a city name.
        """
        logger.info(f"Looking up weather for {location}")
        return "sunny with a temperature of 70 degrees."


def prewarm(proc: JobProcess):
    # Preload VAD into shared process state
    proc.userdata["vad"] = silero.VAD.load()


async def entrypoint(ctx: JobContext):
    # Add useful context to all logs
    ctx.log_context_fields = {"room": ctx.room.name}
    logger.info(f"Dispatch metadata: {ctx.job.metadata!r}")
    phone_number = _extract_phone_number(ctx.job.metadata)
    outbound_trunk_id = os.getenv("LIVEKIT_OUTBOUND_TRUNK_ID")

    # Connect agent to the room before starting session components
    await ctx.connect()

    # Voice pipeline tuned for telephony
    session = AgentSession(
        # LLM, the brain
        llm=openai.LLM(model="gpt-4o-mini"),
        # STT, the ears
        stt=deepgram.STT(model="nova-3", language="multi"),
        # TTS, the voice
        tts=cartesia.TTS(voice="6f84f4b8-58a2-430c-8c79-688dad597532"),
        # Turn detection and VAD
        turn_detection=MultilingualModel(),
        vad=ctx.proc.userdata["vad"],
        # Let the LLM start drafting before end of turn
        preemptive_generation=True,
    )

    @session.on("agent_false_interruption")
    def _on_agent_false_interruption(ev: AgentFalseInterruptionEvent):
        logger.info("false positive interruption, resuming")
        session.generate_reply(instructions=ev.extra_instructions or NOT_GIVEN)

    # Metrics
    usage_collector = metrics.UsageCollector()

    @session.on("metrics_collected")
    def _on_metrics_collected(ev: MetricsCollectedEvent):
        metrics.log_metrics(ev.metrics)
        usage_collector.collect(ev.metrics)

    async def log_usage():
        summary = usage_collector.get_summary()
        logger.info(f"Usage: {summary}")

    ctx.add_shutdown_callback(log_usage)

    # Start the session, join with telephony tuned noise cancellation
    await session.start(
        agent=Assistant(),
        room=ctx.room,
        room_input_options=RoomInputOptions(
            # Use BVCTelephony for phone audio
            noise_cancellation=noise_cancellation.BVCTelephony(),
        ),
    )

    # Outbound mode: dispatch metadata includes {"phone_number": "+1..."}
    if phone_number:
        if not outbound_trunk_id:
            raise RuntimeError(
                "LIVEKIT_OUTBOUND_TRUNK_ID is required for outbound dialing."
            )

        logger.info(f"Dialing outbound call to {phone_number}")
        await ctx.api.sip.create_sip_participant(
            api.CreateSIPParticipantRequest(
                room_name=ctx.room.name,
                sip_trunk_id=outbound_trunk_id,
                sip_call_to=phone_number,
                participant_identity="callee",
                wait_until_answered=True,
            )
        )
        await session.generate_reply(
            instructions="Introduce yourself and ask how you can help."
        )
    else:
        logger.warning("No valid phone_number found in dispatch metadata; skipping dial.")


if __name__ == "__main__":
    # agent_name must match your SIP dispatch rule target
    cli.run_app(
        WorkerOptions(
            entrypoint_fnc=entrypoint,
            prewarm_fnc=prewarm,
            agent_name="telephony_agent",
        )
    )
