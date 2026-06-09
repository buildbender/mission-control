# Mission Control

An AI agent operations dashboard built with Next.js. Designed for teams running AI agents across social media, community management, content, and analytics.

## Overview

Mission Control gives you a single pane of glass across your AI agent team — task queues, agent roster, content calendars, X analytics, YouTube performance, news digests, and operational logs.

## Features

| Section | Description |
|---------|-------------|
| **Tasks** | Kanban-style task board — assign to agents, track status, filter by assignee |
| **Projects** | Group tasks into projects with progress tracking |
| **Team** | Agent roster — roles, responsibilities, and reporting structure |
| **Calendar** | Scheduled jobs and upcoming content drops |
| **X** | Multi-account X dashboard — post drafts, engagement targets, trending topics, top posts |
| **YouTube** | Channel performance, video stats, optimization flags, guest ideas |
| **Newsletter** | Content calendar and brief generator |
| **News** | Live intelligence digest — market, macro, and crypto headlines |
| **Logs** | Agent activity log and system events |
| **Diary** | Shared team notes and context |
| **Docs** | Internal documentation and SOPs |

## Agent Team Structure

The app ships with a generic 5-member AI agent team structure. Rename to match your own:

| ID | Default Role |
|----|-------------|
| `owner` | Human owner / decision-maker |
| `chief` | Chief of Staff AI — coordinates, routes, reviews |
| `social` | Social Media AI — X strategy, post drafts, engagement |
| `community` | Community AI — Discord, member calls, sentiment |
| `analyst` | Data Analyst AI — reports, newsletters, research |

To customize: update the `ASSIGNEES` array in `app/tasks/page.tsx` and the team data in `app/team/page.tsx`.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- File-based persistence (JSON flat files via API routes)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

The app uses file-based storage by default (no database required). Data lives in `data/` at the project root. To connect live APIs, update the relevant `app/api/*/route.ts` files:

- **X API** — `app/api/x/route.ts`
- **YouTube API** — `app/api/youtube/route.ts`
- **News** — `app/api/news/route.ts` (currently uses NewsAPI)

## Deployment

Works on any Node.js host. For Vercel:

```bash
vercel deploy
```

## Structure

```
app/
  api/          # API routes (tasks, projects, news, x, youtube, logs, diary, docs)
  tasks/        # Task board
  projects/     # Project tracker
  team/         # Agent roster
  calendar/     # Scheduled jobs + content calendar
  x/            # X multi-account dashboard
  youtube/      # YouTube channel dashboard
  newsletter/   # Newsletter calendar + brief generator
  news/         # News digest
  logs/         # Activity logs
  diary/        # Team notes
  docs/         # Internal docs
components/
  Sidebar.tsx   # Nav sidebar
  Avatar.tsx    # Agent avatars
```
