---
title: Real-time voice agent for AI-assisted user interviews
subtitle: An AI conducts user interviews by voice call and then writes a problem report.
year: Winter 2026/27 · ongoing
role: 'University project · [TODO: own role]'
team: '[TODO: team size]'
stack:
  - Python
  - LiveKit Agents 1.8
  - WebRTC
  - Azure AI Voice Live (Microsoft Foundry)
  - GPT-4.1
  - Next.js 16
  - React 19
  - Docker Compose
  - Caddy
  - Azure
links:
  - label: '[TODO: GitHub repo, if public]'
mediaTodo: '[TODO: demo video, 60–90 s, with an interview excerpt and the finished report (MP4/WebM, poster image, self-hosted); screenshot of the interface]'
visual: voice
order: 2
featured: true
focus: AI + engineering
summary:
  problem: 'Quick prototypes need requirements from real users. The agent runs that interview by voice. [TODO: sharpen the problem in your own words]'
  role: '[TODO: own role, team size]'
  result: '[TODO: status/outcome after the end of the semester]'
---

## Key decisions

- **Talking instead of typing.** Speech recognition, GPT-4.1 and the voice run over one real-time connection (Azure AI Voice Live).
- **Knows when someone is done.** The agent listens to what is said, not just for pauses.
- **The clock runs in code.** The model has no sense of time, so the code changes its instructions during the call, for example near the end.
- **A report without extra work.** After the call, an agent turns the transcript into a problem report with quotes.
- **Privacy and operations.** Data stays in the EU, we run our own LiveKit server, and everything starts with one `docker compose up`.
- **Voice call instead of an avatar.** [TODO: reason]
