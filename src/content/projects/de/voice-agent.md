---
title: Echtzeit-Sprachagent für KI-gestützte Nutzerinterviews
subtitle: KI führt Nutzerinterviews per Sprachanruf und erstellt danach einen Problembericht.
year: WS 2026/27 · laufend
role: 'Studienprojekt · [TODO: eigene Rolle]'
team: '[TODO: Teamgröße]'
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
  - label: '[TODO: GitHub-Repo, falls öffentlich]'
mediaTodo: '[TODO: Demo-Video 60–90 s mit Interview-Ausschnitt und fertigem Bericht (MP4/WebM, mit Poster-Bild, selbst gehostet); Screenshot der Oberfläche]'
visual: voice
order: 2
featured: true
focus: KI + Entwicklung
summary:
  problem: 'Für schnell gebaute Wegwerf-Prototypen müssen Anforderungen von Nutzern erhoben werden – der Agent führt dieses Interview per Stimme. [TODO: Problem in eigenen Worten schärfen]'
  role: '[TODO: eigene Rolle, Teamgröße]'
  result: '[TODO: Stand/Ergebnis nach Semesterende]'
---

## Wichtige Entscheidungen

- **Echtzeit-Sprache über WebRTC statt Text-Chat.** Spracherkennung, LLM (GPT-4.1) und deutsche Neural-Stimme laufen über Azure AI Voice Live in einer einzigen Echtzeit-Verbindung.
- **Semantische Turn-Erkennung.** Der Agent erkennt per multilingualem semantischem VAD, wann die Person fertig gesprochen hat, statt nur auf Stille zu warten.
- **Zeitsteuerung im Code statt im Modell.** Das LLM hat keine Uhr. Deshalb läuft die Zeit im Code mit, und die Anweisungen an das Modell ändern sich während des Gesprächs (Abschlussphase, Zeit abgelaufen).
- **Automatische Auswertung.** Nach dem Interview schreibt ein Agent aus dem Transkript einen strukturierten Problembericht mit Zitaten – über dieselbe Voice-Live-Ressource im Textmodus.
- **Datenschutz und Betrieb.** Verarbeitung in der EU (Sweden Central), selbst gehosteter LiveKit-Server, Start mit einem `docker compose up`, HTTPS über Caddy mit Let's Encrypt (nötig, weil Browser das Mikrofon nur über HTTPS freigeben), Deployment auf einer Azure VM.
- **Sprachanruf statt Avatar.** Ursprünglich als Avatar geplant, jetzt bewusst reiner Sprachanruf. [TODO: Grund]
