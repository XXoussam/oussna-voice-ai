# LiveKit + Twilio Outbound Calling Setup

This guide sets up outbound phone calls where your LiveKit agent calls a real phone number through Twilio Elastic SIP Trunking.

## 1. Prerequisites

- Twilio account with:
  - Elastic SIP Trunking enabled
  - a purchased Twilio phone number
  - Twilio CLI installed and authenticated
- LiveKit Cloud project and deployed agent
- Required model keys set in LiveKit agent secrets:
  - `OPENAI_API_KEY`
  - `CARTESIA_API_KEY`
  - `DEEPGRAM_API_KEY`

## 2. Create Twilio SIP trunk (CLI)

```powershell
twilio api trunking v1 trunks create `
  --friendly-name "PAERSONA" `
  --domain-name "paersona.pstn.twilio.com"
```

Save the returned trunk SID `TK_...`.

## 3. Attach your Twilio number to trunk

```powershell
twilio phone-numbers list

twilio api trunking v1 trunks phone-numbers create `
  --trunk-sid TKxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx `
  --phone-number-sid PNxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## 4. Configure Twilio outbound auth (Console)

In Twilio Console:

1. `Elastic SIP Trunking -> Credential Lists`:
   Create a credential list (username/password).
2. `Elastic SIP Trunking -> Trunks -> <your trunk> -> Termination -> Authentication`:
   Attach that credential list.
3. Copy the Termination SIP URI domain. Example: `paersona.pstn.twilio.com`.

## 5. Configure LiveKit outbound trunk JSON

Edit `outbound-trunck.json`:

```json
{
  "trunk": {
    "name": "Twilio outbound trunk",
    "address": "paersona.pstn.twilio.com",
    "numbers": ["+19342227811"],
    "authUsername": "<twilio-credential-username>",
    "authPassword": "<twilio-credential-password>"
  }
}
```

Notes:
- `address` must match Twilio termination domain exactly.
- `numbers` must be E.164 (`+1...`, `+33...`).

## 6. Create outbound trunk in LiveKit

From project folder:

```powershell
cd C:\Users\saoud\OneDrive\Bureau\AKAINO\new-voice\oussna-voice

lk sip outbound create .\outbound-trunck.json
lk sip outbound list
```

Copy the LiveKit outbound trunk ID `ST_...`.

## 7. Set required LiveKit Cloud secret

Set the trunk ID in cloud secrets:

```powershell
lk agent update-secrets --secrets "LIVEKIT_OUTBOUND_TRUNK_ID=ST_xxxxxxxxxxxxx"
lk agent secrets
```

Important:
- `.env.local` is local only.
- For deployed cloud agent, secrets must be set with `lk agent update-secrets`.

## 8. Deploy agent

```powershell
lk agent deploy
```

## 9. Trigger outbound call

Use valid JSON metadata in PowerShell:

```powershell
$meta = '{"phone_number":"+33753674929"}'
lk dispatch create --new-room --agent-name telephony_agent --metadata $meta
```

## 10. Watch logs

```powershell
lk agent logs
```

Expected line:
- `Dialing outbound call to +...`

## 11. Optional: dispatch rule

For outbound-only, SIP dispatch rules are not required.

Use `dispatch-rule.json` only if you also want inbound SIP/PSTN calls routed to your agent:

```powershell
lk sip dispatch create .\dispatch-rule.json
```

## Troubleshooting

1. `LIVEKIT_OUTBOUND_TRUNK_ID is required`
- Set cloud secret with `lk agent update-secrets`.

2. OpenAI `429 insufficient_quota`
- Add billing/quota to OpenAI account or use another key.
- Update LiveKit secret:
  - `lk agent update-secrets --secrets "OPENAI_API_KEY=sk-..."`

3. Dispatch metadata shown as `{phone_number:+...}`
- Use PowerShell variable approach shown in step 9.

4. Call rings but no speech
- Check `OPENAI_API_KEY`, `CARTESIA_API_KEY`, `DEEPGRAM_API_KEY` in `lk agent secrets`.

5. Twilio auth failure
- Verify trunk credential list is attached under Termination auth.
- Verify `authUsername` and `authPassword` in `outbound-trunck.json`.

## Security

- Never commit real credentials to git.
- Rotate any key/password you shared in logs or chat.
