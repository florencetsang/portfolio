---
title: Bible Tree
summary: An interactive family tree of the Bible. Explore hundreds of people and their relationships, and trace any person's ancestry back through the generations with one tap.
tags: [Data visualisation, Education, Interactive]
stack: [React, TypeScript, React Flow, Vite, Vitest, Cloudflare Workers]
liveUrl: https://bible-tree.florencesytsang.workers.dev/
screenshot: ./screenshot.png
screenshotAlt: Bible Tree showing an interactive graph of biblical family relationships
featured: true
order: 2
year: '2026'
role: Design & development
status: Live
---

## The challenge

Biblical genealogies are spread across many books and often skip generations, which makes it hard to see how people are actually related. Static charts quickly become unreadable.

## The solution

Bible Tree turns the genealogies into a **zoomable, interactive graph**:

- Pan and zoom across the whole family tree, from Adam onwards.
- Select a person to highlight their full line of ancestors and descendants.
- A detail drawer shows parents, spouses and children, including "generation-skip" links where Scripture jumps several generations (e.g. *Jesus, son of David*).
- The relationship data is plain JSON with automated tests, so new people and links can be added safely.

## Outcome

A fast, lightweight web app hosted on Cloudflare's edge network that makes a complex dataset approachable for Bible study groups, teachers and curious readers.
