---
title: AppDecide
subtitle: 'The tool from my Bachelor’s thesis: native app, cross-platform or web app?'
year: '2025'
role: Bachelor's thesis
team: Solo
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
coverAlt: 'AppDecide start page: “Mobile Development Advisor” with the buttons “Start assessment” and “Read the thesis” and the three strategies compared, Native, Cross-Platform and Web App'
order: 3
featured: true
focus: Research + engineering
summary:
  problem: 'Native, cross-platform or web app gets decided early. Often on gut feeling.'
  role: 'All on my own: reviewed the literature, surveyed 40 people and built the tool from that.'
  result: 'The tool is live and the code is on GitHub. Key finding: hardly anyone installs an app they rarely need.'
steps:
  - title: Nine questions instead of gut feeling
    text: 'Budget, team, offline, updates. Whatever matters most to you counts double.'
    image: ../../../assets/projects/appdecide/question.png
    alt: 'Question 1 of 9: “Do you need to use the following device-specific features: Access Contacts, NFC, Bluetooth, or SMS?” with three answers, the list of all nine criteria on the left and the “Double weight” switch turned on'
  - title: A clear recommendation
    text: 'Each strategy gets a score in percent, plus a few tips for building it.'
    image: ../../../assets/projects/appdecide/result.png
    alt: 'Result: “Web App is the best fit for your requirements.” Table with Web App 73%, Cross-Platform 54%, Native 48%, followed by three recommendations for web apps'
  - title: Conflicts become visible
    text: 'Here the web app wins even though NFC is needed. The tool flags the conflict and explains it with sources.'
    image: ../../../assets/projects/appdecide/conflict.png
    alt: 'Criteria list showing “1 conflict”: the NFC and Bluetooth criterion is marked red and expanded, with an explanation and three sources'
thesis:
  kind: Bachelor's thesis
  title: 'Criteria and best practices for choosing between a native mobile app, a web app and a hybrid app'
  meta: HdM Stuttgart · March 2025
  question: '“Which technological, economic and user-related criteria are decisive when choosing between a native app, a web app and a hybrid app, and which best practices follow from them?”'
  method:
    - Reviewed the literature on technology, cost and user behavior
    - Ran my own survey with 40 people
    - Nine criteria, weighted along the Fibonacci sequence
    - Built it as an installable web app
  findings:
    - title: Rarely used means not installed
      text: '29 of 40 won’t install an app they would rarely use.'
      dots:
        total: 40
        value: 29
        caption: 29 of 40 won’t install an app they would rarely use
    - title: More people know the step than the term
      text: 'You install a PWA like a bookmark on your home screen.'
      bars:
        - label: Website on home screen
          value: 37.5
          display: 37.5%
        - label: Know PWAs
          value: 25
          display: 25%
    - title: iOS users care about native design almost twice as often
      text: 'This many care that an app feels like the rest of their system.'
      bars:
        - label: iOS
          value: 61
          display: 61%
        - label: Android
          value: 35
          display: 35%
  findingsNote: My own survey, n = 40
  href: https://appdecide.netlify.app/Bachelor_Arbeit.pdf
---
