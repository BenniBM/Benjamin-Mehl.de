---
title: AppDecide
subtitle: 'Das Tool aus meiner Bachelorarbeit: native App, Cross-Platform oder Web-App?'
year: '2025'
role: Bachelorarbeit
team: Einzelarbeit
stack:
  - TypeScript
  - React
  - Tailwind CSS
  - PWA
links:
  - label: appdecide.netlify.app
    href: https://appdecide.netlify.app
  - label: GitHub
    href: https://github.com/BenniBM/AppDecide
cover: ../../../assets/projects/appdecide.png
coverAlt: 'Startseite von AppDecide: „Mobile Development Advisor“ mit den Buttons „Start assessment“ und „Read the thesis“ und den drei verglichenen Strategien Native, Cross-Platform und Web App'
order: 3
featured: true
focus: Forschung + Entwicklung
summary:
  problem: 'Ob nativ, Cross-Platform oder Web-App wird früh entschieden. Oft nach Bauchgefühl.'
  role: 'Alles allein: Literatur ausgewertet, 40 Leute befragt und daraus das Tool gebaut.'
  result: 'Das Tool ist online, der Code auf GitHub. Wichtigste Erkenntnis: Eine App, die man selten braucht, installiert kaum jemand.'
steps:
  - title: Neun Fragen statt Bauchgefühl
    text: 'Budget, Team, Offline, Updates. Was einem besonders wichtig ist, zählt doppelt.'
    image: ../../../assets/projects/appdecide/question.png
    alt: 'Frage 1 von 9: „Do you need to use the following device-specific features: Access Contacts, NFC, Bluetooth, or SMS?“ mit drei Antworten, links die Liste aller neun Kriterien, unten der aktivierte Schalter „Double weight“'
  - title: Eine klare Empfehlung
    text: 'Jede Strategie bekommt einen Wert in Prozent. Dazu ein paar Tipps für die Umsetzung.'
    image: ../../../assets/projects/appdecide/result.png
    alt: 'Ergebnis: „Web App is the best fit for your requirements.“ Tabelle mit Web App 73 %, Cross-Platform 54 %, Native 48 %, darunter drei Empfehlungen für Web-Apps'
  - title: Widersprüche werden sichtbar
    text: 'Hier gewinnt die Web-App, obwohl NFC gebraucht wird. Das Tool zeigt den Konflikt und erklärt ihn mit Quellen.'
    image: ../../../assets/projects/appdecide/conflict.png
    alt: 'Kriterienliste mit „1 conflict“: Das Kriterium zu NFC und Bluetooth ist rot markiert und aufgeklappt, mit Erklärung und drei Quellen'
thesis:
  kind: Bachelorarbeit
  title: 'Eruierung von Kriterien und Best Practices zur Entwicklungsentscheidung zwischen mobiler nativer App, Web-App und hybrider App'
  meta: HdM Stuttgart · März 2025
  question: '„Welche technologischen, wirtschaftlichen und nutzerbezogenen Kriterien sind für die Wahl zwischen nativer App, Web-App und hybrider App entscheidend, und welche Best Practices lassen sich daraus ableiten?“'
  method:
    - Literatur zu Technik, Kosten und Nutzerverhalten ausgewertet
    - Eigene Umfrage mit 40 Leuten
    - Neun Kriterien, gewichtet nach der Fibonacci-Folge
    - Als installierbare Web-App umgesetzt
  findings:
    - title: Selten genutzt heißt nicht installiert
      text: '29 von 40 installieren keine App, die sie selten nutzen würden.'
      dots:
        total: 40
        value: 29
        caption: 29 von 40 installieren keine App, die sie selten nutzen würden
    - title: Den Schritt kennen mehr Leute als den Begriff
      text: 'Eine PWA installiert man wie ein Lesezeichen auf dem Homescreen.'
      bars:
        - label: Website auf dem Homescreen
          value: 37.5
          display: 37,5 %
        - label: Kennen PWAs
          value: 25
          display: 25 %
    - title: iOS-Nutzer achten fast doppelt so oft auf natives Design
      text: 'So viele wollen, dass sich eine App wie ihr System anfühlt.'
      bars:
        - label: iOS
          value: 61
          display: 61 %
        - label: Android
          value: 35
          display: 35 %
  findingsNote: Eigene Umfrage, n = 40
  href: https://appdecide.netlify.app/Bachelor_Arbeit.pdf
---
