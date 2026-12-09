---
title: Reitbuch.com
subtitle: Rebuilding a booking platform for more than 800 riding stables and over 100,000 users.
year: 2021 – today
role: Lead developer and product developer (since 2023)
team: Team of two with my manager
stack:
  - PHP
  - CodeIgniter (MVC)
  - Tailwind CSS
  - Progressive web app
links:
  - label: reitbuch.com
    href: https://reitbuch.com
cover: ../../../assets/projects/reitbuch-mockup.png
coverAlt: The new Reitbuch.com interface in a browser and on a phone
coverFrame: plain
order: 1
featured: true
compare:
  - title: Home page
    text: 'You used to land straight in the weekly plan, with the login squeezed into the header. Now the club has its own home page.'
    before:
      desktop: ../../../assets/projects/reitbuch/start-old-desktop.webp
      mobile: ../../../assets/projects/reitbuch/start-old-mobile.webp
    after:
      desktop: ../../../assets/projects/reitbuch/start-new-desktop.webp
      mobile: ../../../assets/projects/reitbuch/start-new-mobile.webp
  - title: Sign in
    text: 'The old page showed the login twice, in the header and in the box below. Now there is one clean page with sign in and register side by side.'
    before:
      desktop: ../../../assets/projects/reitbuch/login-old-desktop.webp
      mobile: ../../../assets/projects/reitbuch/login-old-mobile.webp
    after:
      desktop: ../../../assets/projects/reitbuch/login-new-desktop.webp
      mobile: ../../../assets/projects/reitbuch/login-new-mobile.webp
  - title: Lessons
    aside: 'formerly “weekly plan”'
    text: 'The weekly table became a calendar with a list for each day.'
    before:
      desktop: ../../../assets/projects/reitbuch/unterricht-old-desktop.webp
      mobile: ../../../assets/projects/reitbuch/unterricht-old-mobile.webp
    after:
      desktop: ../../../assets/projects/reitbuch/unterricht-new-desktop.webp
      mobile: ../../../assets/projects/reitbuch/unterricht-new-mobile.webp
  - title: Courses
    aside: 'formerly “course list”'
    text: 'Instead of a list of results there are cards with a picture, dates and free spots.'
    before:
      desktop: ../../../assets/projects/reitbuch/kurse-old-desktop.webp
      mobile: ../../../assets/projects/reitbuch/kurse-old-mobile.webp
    after:
      desktop: ../../../assets/projects/reitbuch/kurse-new-desktop.webp
      mobile: ../../../assets/projects/reitbuch/kurse-new-mobile.webp
  - title: My account
    text: 'A menu leads to bookings, credit and invoices, instead of everything stacked in boxes.'
    before:
      desktop: ../../../assets/projects/reitbuch/konto-old-desktop.webp
      mobile: ../../../assets/projects/reitbuch/konto-old-mobile.webp
    after:
      desktop: ../../../assets/projects/reitbuch/konto-new-desktop.webp
      mobile: ../../../assets/projects/reitbuch/konto-new-mobile.webp
  - title: Admin
    aside: 'shown with the horses page'
    text: 'All admin pages look like this now. The menu sits on the left, the status is a coloured label and forms only open on click.'
    before:
      desktop: ../../../assets/projects/reitbuch/pferde-old-desktop.webp
      mobile: ../../../assets/projects/reitbuch/pferde-old-mobile.webp
    after:
      desktop: ../../../assets/projects/reitbuch/pferde-new-desktop.webp
      mobile: ../../../assets/projects/reitbuch/pferde-new-mobile.webp
focus: Product + engineering
summary:
  problem: 'Customers wanted a modern interface, and the old codebase had hit its technical limits. So we rebuilt the design, architecture and stack, with a focus on security.'
  result: 'In development since mid 2025. The first customer is expected to go live in late 2026 or early 2027.'
---

## Key decisions

- **From plain PHP to CodeIgniter** with a clear MVC architecture.
- **Progressive web app instead of a native app.** My [Bachelor's thesis](/en/projects/appdecide) fed into this decision. A PWA runs right in the browser and can still be added to the home screen. In my survey, 29 of 40 people would not install an app they only use now and then.
