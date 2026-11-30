---
title: Tram Caroling
summary: A live, GPS-aware event app that guided a tram full of carolers around Hong Kong Island, with real-time song lyrics, district prayer points and host controls.
tags: [Event app, PWA, Real-time, Maps]
stack: [Next.js, TypeScript, Tailwind CSS, Supabase, Leaflet, Vercel]
liveUrl: https://tram-caroling.vercel.app
repoUrl: https://github.com/florencetsang/tram-caroling
screenshot: ./screenshot.png
screenshotAlt: Tram Caroling app showing the tram route map and current district
featured: true
order: 1
year: '2026'
role: Product design & full-stack development
status: Live
---

## The challenge

A Hong Kong Island church event put dozens of participants on a two-hour tram loop, singing carols and praying for each district they passed. The organisers needed every phone on board to show **the right song and the right prayer points at the right moment**, even with patchy mobile reception on a moving tram.

## The solution

I designed and built a mobile-first Progressive Web App with five simple tabs:

- **Route**: a live map of the tram line. Each phone uses its own GPS, snaps to the tram track and shows the current district's prayer items plus a preview of the next one.
- **Songs**: lyrics and chords (ChordPro) with transpose, adjustable text size and a live banner that highlights the song and verse the host has selected.
- **People and prayer partners**: participant profiles and an automatic prayer-partner pairing for the session.
- **Admin**: host controls to set the current song, override the district for everyone, broadcast announcements and import the registration spreadsheet.

Everything syncs in real time, works offline for the last-loaded content, keeps the screen awake, and installs to the home screen like a native app.

## Outcome

Organisers ran the whole event from their phones, with no printed song sheets and no shouting over the tram noise. A built-in **demo mode** also lets anyone try the app without a backend.
