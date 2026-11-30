---
title: Panorist
summary: Personalised AI news briefings delivered every morning. Readers choose their topics and Panorist researches, writes and pushes a daily and weekly report to web, iOS and Android.
tags: [AI, Mobile app, Automation]
stack: [Next.js, TypeScript, Gemini API, Neon Postgres, Expo / React Native, Web Push, Vercel Cron]
liveUrl: https://panorist.vercel.app
repoUrl: https://github.com/florencetsang/panorist
screenshot: ./screenshot.png
screenshotAlt: Panorist personalised news briefing
featured: true
order: 4
year: '2026'
role: Architecture & full-stack development
status: Prototype
---

## The challenge

Keeping up with the news across many topics takes time, and generic news feeds are noisy. The goal was a **personal briefing** that arrives at the same time every day, covers only what you care about, and costs almost nothing to run.

## The solution

- Each reader picks categories for a **daily** report and a separate **weekly** report.
- Every morning a scheduled job asks a search-grounded AI model (Google Gemini) for the latest news in each category, then stores the report and sends a **push notification**.
- Readers sign in on the web or in the **iOS / Android app** (Expo) to read past reports with read/unread status and to edit their preferences.
- It is a monorepo with shared TypeScript code between the web app, the API and the mobile app, so features stay consistent across platforms.

## Outcome

A working cross-platform prototype that scales to zero, with no servers to manage and near-zero fixed cost. It shows how AI can be used for practical, everyday automation.
