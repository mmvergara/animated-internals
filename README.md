<div align="center">

<img src="./public/brand/logo-mark-white.svg" width="120" alt="Animated Internals logo" />

# Animated Internals

**See how technology works inside.**<br />
Animated, step-by-step courses on how the tools you use every day work underneath, with the code beside every step.

[![Live site](https://img.shields.io/badge/live-animated--internals.vercel.app-e8c25a)](https://animated-internals.vercel.app)

<a href="https://animated-internals.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/screens/home-dark.png" />
    <img src="./public/screens/home-light.png" width="840" alt="The Animated Internals home page: the headline beside scrolling columns of course screenshots, with the course list below" />
  </picture>
</a>

</div>

Most explanations of how software works stop at a diagram and a rule to memorise. Each course here follows one technology from the code you write to what happens underneath, and animates it one Step at a time, so you watch a promise wait in the Microtask queue or a React render reach the DOM instead of taking it on faith.

This repo is the home page that lists every course and links to its live site. Each course row opens to show its home page and a lesson, loaded straight from that course's own site and cached by the image optimizer, so no screenshot is copied here.

## Courses

- [How Cloudflare Works](https://how-cloudflare-works.vercel.app): BGP Anycast, Unimog L4 load balancing, eBPF/XDP DDoS absorption, Pingora, tiered cache and Workers.
- [How Discord Works](https://how-discord-works.vercel.app): Snowflake IDs, ScyllaDB, Rust request coalescing, Elasticsearch cells and dimensional sharding.
- [How RabbitMQ Works](https://how-rabbitmq-works.vercel.app): producers, exchanges, bindings, queues, competing consumers, acks, prefetch and quorum queues.
- [How Kafka Works](https://how-kafka-works.vercel.app): Records, Partitions, Consumer groups and replication in a real Kafka broker.
- [How SQLite Works](https://how-sqlite-works.vercel.app): a query through bytecode, B-trees and the journal in one file.
- [How Git Works](https://learn-how-git-works.vercel.app): objects, commits, branches, merges and rebases in a real repository.
- [How Containers Work](https://how-containers-work.vercel.app): Images, running Containers, networking and Kubernetes.
- [How LLMs Work](https://learn-how-llms-work.vercel.app): from your text to the next Token, inside a large language model.
- [How the Event Loop Works](https://how-event-loop-works.vercel.app): how JavaScript decides what runs next, in Node and the browser.
- [Inside AI Agents](https://inside-ai-agents.vercel.app): every Message between your code, the Model and its Tools.
- [How React Works](https://learn-how-react-works.vercel.app): React rendering, diffing and committing, Step by Step.
- [How pstack Works](https://how-pstack-works.vercel.app): one request through pstack's agent skills, from routing to proof before the PR.
- [How Matt Pocock's Skills Work](https://how-mattpocock-skills-work.vercel.app): an idea through grilling, specs, tickets, test-driven implementation and review.

## Development

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm check   # lint, typecheck, test, build
```

## Adding a course

1. Add it to `COURSES` in `lib/courses.ts` (slug, title, summary, url, Modules, screenshot alt text).
2. Put its mark in `public/courses/<slug>/icon.svg` and `icon-dark.svg`.
3. Make sure the course site serves `/screens/lesson-light.png`, `lesson-dark.png`, `home-light.png` and `home-dark.png` (2880×1800).
4. Optional: serve a 10-second, 960×600, 60fps clip of its animation at `/screens/stage.mp4` and set `stageVideo: true`, then run `node scripts/make-clips.mjs <slug>` (needs ffmpeg) to make the small copy the hero plays over the screenshot.

The hero columns, image domains and `/api/courses` all follow from `COURSES`.

## License

[MIT](LICENSE)

## Disclaimer

> This is an independent educational project, not affiliated with or endorsed by the makers of the technology it explains. Content is simplified, may contain errors or become outdated, and is provided as is, without warranty. For anything that matters, rely on the official documentation. Product names and trademarks belong to their owners.
