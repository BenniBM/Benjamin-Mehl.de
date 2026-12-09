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
  problem: 'Für schnelle Prototypen braucht man Anforderungen von echten Nutzern. Der Agent führt dieses Interview per Stimme. [TODO: Problem in eigenen Worten schärfen]'
  role: '[TODO: eigene Rolle, Teamgröße]'
  result: '[TODO: Stand/Ergebnis nach Semesterende]'
---

## Wichtige Entscheidungen

- **Sprechen statt tippen.** Spracherkennung, GPT-4.1 und Stimme laufen über eine einzige Echtzeit-Verbindung (Azure AI Voice Live).
- **Erkennt, wann jemand fertig ist.** Der Agent achtet auf den Inhalt, nicht nur auf Pausen.
- **Die Uhr läuft im Code.** Das Modell kennt keine Zeit. Deshalb ändert der Code die Anweisungen im Gespräch, etwa kurz vor Schluss.
- **Bericht ohne Nacharbeit.** Nach dem Gespräch macht ein Agent aus dem Transkript einen Problembericht mit Zitaten.
- **Datenschutz und Betrieb.** Die Daten bleiben in der EU, der LiveKit-Server läuft bei uns, gestartet wird alles mit einem `docker compose up`.
- **Sprachanruf statt Avatar.** [TODO: Grund]
