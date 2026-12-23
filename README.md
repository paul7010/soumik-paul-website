# Soumik Paul Website

A Next.js App Router website for Soumik Paul's professional profile.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Journal articles

Add a `.md` or `.mdx` file to `content/journal/` with frontmatter:

```md
---
title: Article title
slug: article-slug
date: 2026-12-23
category: Management & Leadership
excerpt: A short editorial summary.
tags:
  - leadership
featuredImage: /images/article-image.jpg
published: true
featured: false
---

Article body.
```

Only articles with `published: true` are public.

## Replacing content

- Profile details: `data/profile.ts`
- Experience: `data/experience.ts`
- Leadership: `data/leadership.ts`
- Projects: `data/projects.ts`
- Portrait: `public/images/soumik-paul-profile.jpg`
- Resume: `public/documents/soumik-paul-resume.pdf`

No environment variables are required for the current static implementation.

## Production

```bash
npm run build
npm start
```

Deploy by connecting the GitHub repository to Vercel and selecting the repository root.
