<div align="center">

<img src="./public/brand/logo-mark-white.svg" width="120" alt="Animated Internals logo" />

# Animated Internals

**See how technology works inside.**<br />
Animated, step-by-step courses on how the tools you use every day work underneath, with the code beside every step.

[![Live site](https://img.shields.io/badge/live-animated--internals.vercel.app-e8c25a)](https://animated-internals.vercel.app)

<a href="https://animated-internals.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/screens/home-dark.png" />
    <img src="./public/screens/home-light.png" width="840" alt="The Animated Internals home page: the headline beside a tilted wall of scrolling course previews" />
  </picture>
</a>

</div>

Most explanations of how software works stop at a diagram and a rule to memorise. Each course here follows one technology from the code you write to what happens underneath, and animates it one Step at a time, so you watch a promise wait in the Microtask queue or a React render reach the DOM instead of taking it on faith.

This repo is the home page that lists every course and links to its live site. Each course row opens to show its home page and a lesson, loaded straight from that course's own site and cached by the image optimizer, so no screenshot is copied here.

## Development

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm check   # lint, typecheck, test, build
```

## Adding a course

1. Add it to `COURSES` in `lib/courses.ts` (slug, title, summary, url, Modules, screenshot alt text).
2. Put its mark in `public/courses/<slug>/icon.svg` and `icon-dark.svg`.
3. Make sure the course site serves `/screens/lesson-light.png`, `lesson-dark.png`, `home-light.png` and `home-dark.png` (2880×1800). When a course retakes one, raise that course's `shotVersion` in `lib/courses.ts` (home starts at 35, lesson at 1).
4. Optional: serve a 10-second, 960×600, 60fps clip of its animation at `/screens/stage.mp4` and set `stageVideo: true`, then run `node scripts/make-clips.mjs <slug>` (needs ffmpeg) to make the small copy the hero plays over the screenshot.

The hero columns, image domains and `/api/courses` all follow from `COURSES`.

## License

[MIT](LICENSE)

## Disclaimer

> This is an independent educational project, not affiliated with or endorsed by the makers of the technology it explains. Content is simplified, may contain errors or become outdated, and is provided as is, without warranty. For anything that matters, rely on the official documentation. Product names and trademarks belong to their owners.

## Courses

- [How WebRTC Works](https://how-webrtc-works.vercel.app): SDP offers and answers, NAT traversal with ICE, STUN and TURN, DTLS-SRTP encryption, and data channels.
- [How Image Generation Works](https://how-image-generation-works.vercel.app): diffusion models, noise schedules, U-Nets, samplers, VAE latents, cross-attention, and guidance.
- [How WebAssembly Works](https://how-webassembly-works.vercel.app): binary sections, streaming compilation, the operand stack, control flow, linear memory, and traps.
- [How DNS Works](https://how-dns-works.vercel.app): recursive resolution, delegation and glue, zone files, TTL and negative caching, wire format, and EDNS0.
- [How Kubernetes Works](https://how-kubernetes-works.vercel.app): the control loop, scheduling, probes, OOM kills, graceful termination, ReplicaSets, and rolling updates.
- [How OpenAPI Works](https://how-openapi-works.vercel.app): OpenAPI 3.1 paths, parameter serialization, `$ref` pointers, JSON Schema 2020-12 composition, and Swagger UI / SDK generation.
- [How Firebase Works](https://how-firebase-works.vercel.app): Cloud Firestore indexes, offline sync, Auth ID tokens, Security Rules, transactions, and Cloud Functions.
- [How EffectJS Works](https://how-effectjs-works.vercel.app): lazy `Effect<A, E, R>` blueprints, typed error channels, Layer graphs, Scopes, and structured Fiber concurrency.
- [How Tailscale Works](https://how-tailscale-works.vercel.app): control-plane NetMaps, Quad100 MagicDNS, STUN/DISCO/DERP NAT traversal, Birthday Paradox probing, and ACL Packet Filters.
- [How Terraform Works](https://how-terraform-works.vercel.app): HCL dependency DAGs, gRPC provider plugins, three-way state diffs, and remote backend locking.
- [How Cloudflare Pages Works](https://how-cloudflare-pages-works.vercel.app): immutable Git-to-edge builds, `_redirects` and `_headers` evaluation, and Pages Functions middleware.
- [How Sentry Works](https://how-sentry-works.vercel.app): SDK capture, Envelopes, Relay PII scrubbing, source map symbolication, issue grouping, and distributed tracing.
- [How Rust Ownership Works](https://how-rust-ownership-works.vercel.app): stack frames, heap buffers, moves, shared and mutable borrows, and compile-time lifetimes.
- [How gRPC Works](https://how-grpc-works.vercel.app): Protobuf wire bytes, HTTP/2 stream multiplexing, streaming RPC modes, deadlines, retries, and L7 load balancing.
- [How Go Concurrency Works](https://how-go-concurrency-works.vercel.app): goroutines, the G-M-P scheduler, channel ring buffers, work stealing, and `select` coordination.
- [How Vue.js Works](https://how-vuejs-works.vercel.app): Proxy dependency tracking, PatchFlags and Block Trees, keyed list diffing, and microtask flushing.
- [How Zod Validation Works](https://how-zod-validation-works.vercel.app): Zod v4 schemas, type gates, constraint checks, unknown key policies, coercion, and transforms.
- [How AI Models Are Trained](https://how-ai-models-are-trained.vercel.app): forward passes, backpropagation, AdamW, mixed-precision memory, LoRA, and DPO in PyTorch.
- [How a JIT Compiler Works](https://how-jit-compiler-works.vercel.app): bytecode interpreters, tiered compilation, hidden classes, inline caches, and speculative deoptimisation.
- [How Svelte Works](https://how-svelte-works.vercel.app): Svelte 5 compilation, template DOM cloning, runes signal graphs, and fine-grained DOM updates.
- [How Music Recognition Works](https://how-music-recognition-works.vercel.app): STFT spectrograms, constellation peaks, combinatorial hash pairs, and time-offset histograms matching songs in milliseconds.
- [How Grok Bots Work](https://how-grok-bots-work.vercel.app): persistent cloud VMs, MCP tool servers, isolated OAuth credentials, and multi-bot squad coordination.
- [How FFmpeg Video Compression Works](https://how-ffmpeg-video-compression-works.vercel.app): YUV 4:2:0, macroblocks, DCT quantization, motion vectors, I/P/B GOPs, CRF rate control, and the FFmpeg filtergraph.
- [How JavaScript Closures Work](https://how-javascript-closures-work.vercel.app): lexical environment records, heap-allocated closures, loop captures, stale references, TDZ, and memory retention.
- [How Speech-to-Text Works](https://how-speech-to-text-works.vercel.app): PCM sampling, Hann framing, log-Mel spectrograms, Conformer self-attention, CTC blank alignment, and beam decoding.
- [How VPN Tunnels Work](https://how-vpn-tunnels-work.vercel.app): WireGuard UDP encapsulation, Cryptokey Routing (`AllowedIPs`), 1-RTT Noise handshakes, and seamless roaming across NAT.
- [How MCP Works](https://how-mcp-works.vercel.app): Hosts, Clients, and Servers negotiating JSON-RPC 2.0 handshakes, tools, resources, prompts, and stdio/HTTP transports.
- [How GraphQL Works](https://how-graphql-works.vercel.app): query parsing, static schema validation, resolver trees, Non-Null error bubbling, and DataLoader microtask batching.
- [How Netflix Works](https://how-netflix-works.vercel.app): Cosmos per-shot VMAF convex-hull encoding, three-tier recommendations, and Open Connect ISP edge appliances.
- [How Browser Rendering Works](https://how-browser-rendering-works.vercel.app): Blink's Main Thread, LayoutNG, Paint, the Compositor Thread and Viz 256×256 GPU tiles within the 16.67 ms VSync budget.
- [How GitHub Actions Works](https://how-github-actions-works.vercel.app): workflow triggers, job DAG fan-out across ephemeral runners, expression interpolation, caches, artifacts and OIDC security boundaries.
- [How Stripe Works](https://how-stripe-works.vercel.app): double-entry fund flows, clearing vessels, Data Quality scores and immutable two-phase ledger repairs.
- [How GitLab Works](https://how-gitlab-works.vercel.app): NGINX, Workhorse bypassing Puma, Git pushes through Gitaly and Praefect, and Runners pulling CI/CD jobs.
- [How Cloudflare Works](https://how-cloudflare-works.vercel.app): BGP Anycast, Unimog L4 load balancing, eBPF/XDP DDoS absorption, Pingora, tiered cache and Workers.
- [How Discord Works](https://how-discord-works.vercel.app): Snowflake IDs, ScyllaDB, Rust request coalescing, Elasticsearch cells and dimensional sharding.
- [How RabbitMQ Works](https://how-rabbitmq-works.vercel.app): producers, exchanges, bindings, queues, competing consumers, acks, prefetch and quorum queues.
- [How Kafka Works](https://how-kafka-works.vercel.app): Records, Partitions, Consumer groups and replication in a real Kafka broker.
- [How SQLite Works](https://how-sqlite-works.vercel.app): a query through bytecode, B-trees and the journal in one file.
- [How Nginx Works](https://how-nginx-works.vercel.app): one Worker handling many connections, Server blocks, Locations, reverse proxying and load balancing.
- [How MongoDB Works](https://how-mongodb-works.vercel.app): Documents, Collections, Indexes sparing full scans and the aggregation pipeline.
- [How Redis Works](https://how-redis-works.vercel.app): single-threaded Command execution, in-memory data types, key expiry and eviction.
- [How Superpowers Works](https://how-superpowers-works.vercel.app): self-firing agent skills, design docs and plans, red-then-green tests, fresh subagents and evidence before claims.
- [How pstack Works](https://how-pstack-works.vercel.app): one request through pstack's agent skills, from routing to proof before the PR.
- [How Matt Pocock's Skills Work](https://how-mattpocock-skills-work.vercel.app): an idea through grilling, specs, tickets, test-driven implementation and review.
- [How Git Works](https://learn-how-git-works.vercel.app): objects, commits, branches, merges and rebases in a real repository.
- [How Containers Work](https://how-containers-work.vercel.app): Images, running Containers, networking and Kubernetes.
- [How LLMs Work](https://learn-how-llms-work.vercel.app): from your text to the next Token, inside a large language model.
- [How the Event Loop Works](https://how-event-loop-works.vercel.app): how JavaScript decides what runs next, in Node and the browser.
- [Inside AI Agents](https://inside-ai-agents.vercel.app): every Message between your code, the Model and its Tools.
- [How React Works](https://learn-how-react-works.vercel.app): React rendering, diffing and committing, Step by Step.
