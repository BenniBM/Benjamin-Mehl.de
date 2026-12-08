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
  problem: 'Quickly built throwaway prototypes need requirements gathered from users – the agent runs that interview by voice. [TODO: sharpen the problem in your own words]'
  role: '[TODO: own role, team size]'
  result: '[TODO: status/outcome after the end of the semester]'
---

## Key decisions

- **Real-time voice over WebRTC instead of a text chat.** Speech recognition, the LLM (GPT-4.1) and a German neural voice run through Azure AI Voice Live in a single real-time connection.
- **Semantic turn detection.** The agent uses multilingual semantic VAD to recognise when the person has finished speaking, rather than just waiting for silence.
- **Timing in code, not in the model.** The LLM has no clock. So the code keeps time and changes the model's instructions during the conversation (wrap-up phase, time up).
- **Automatic analysis.** After the interview, an agent turns the transcript into a structured problem report with quotes – using the same Voice Live resource in text mode.
- **Privacy and operations.** Processing in the EU (Sweden Central), a self-hosted LiveKit server, started with a single `docker compose up`, HTTPS via Caddy with Let's Encrypt (needed because browsers only allow microphone access over HTTPS), deployed on an Azure VM.
- **Voice call instead of an avatar.** Originally planned as an avatar, now deliberately a plain voice call. [TODO: reason]
