/** Course categories, in the order the home page's filter shows them. */
export const TOPICS = [
  "AI",
  "Skills",
  "Web",
  "Networking",
  "DevOps",
  "Systems",
] as const
export type Topic = (typeof TOPICS)[number]

export type Course = {
  slug: string
  title: string
  /** Every category the Course is listed under; at least one. */
  topics: [Topic, ...Topic[]]
  summary: string
  /** Module titles, in the order the Course teaches them. */
  modules: string[]
  url: string
  /** Alt text for the Lesson screenshot the Course's own site serves at `/screens/lesson-{light,dark}.png`. */
  shotAlt: string
  /** Raise a screen's number when this Course retakes that screenshot, so only its copies are optimized again. Unset, home is 35 and lesson is 1. */
  shotVersion?: { home?: number; lesson?: number }
  /** The Course's site serves a looping clip of its Stage at `/screens/stage.mp4`; `scripts/make-clips.mjs` makes the small copy the home page plays. */
  stageVideo?: true
}

/** Deployed courses, newest first. */
export const COURSES: Course[] = [
  {
    slug: "how-webrtc-works",
    stageVideo: true,
    title: "How WebRTC Works",
    topics: ["Web", "Networking"],
    summary:
      "Watch SDP offers cross a signaling server, STUN discover public addresses, ICE punch through NATs, TURN relay what gets blocked, and DTLS-SRTP encrypt the call — with code beside every Step.",
    modules: [
      "Peer Connections & Signaling (SDP)",
      "NAT Traversal: ICE, STUN & TURN",
      "Encrypted Media & Data Channels",
    ],
    url: "https://how-webrtc-works.vercel.app",
    shotAlt:
      "A Lesson from How WebRTC Works: a Step guide, NAT hole punching between two peers on the Stage, and the TypeScript code beside it",
  },
  {
    slug: "how-image-generation-works",
    stageVideo: true,
    title: "How Image Generation Works",
    topics: ["AI"],
    summary:
      "Watch pure noise turn into a picture through noise schedules, U-Net skip connections, VAE latents, cross-attention, and classifier-free guidance — with the math and Python beside every Step.",
    modules: [
      "Noise & Reverse Diffusion",
      "Latent Space & VAE Compression",
      "Prompt Conditioning & Guidance",
    ],
    url: "https://how-image-generation-works.vercel.app",
    shotAlt:
      "A Lesson from How Image Generation Works: a Step guide, a U-Net predicting the noise on the Stage, and the Python code beside it",
  },
  {
    slug: "how-webassembly-works",
    stageVideo: true,
    title: "How WebAssembly Works",
    topics: ["Web", "Systems"],
    summary:
      "Watch .wasm bytes get validated and compiled, values push and pop on the operand stack, and linear memory fill and grow — with the text format and JavaScript host beside every Step.",
    modules: [
      "Binary format and compilation",
      "The stack machine",
      "Linear memory and safety",
    ],
    url: "https://how-webassembly-works.vercel.app",
    shotAlt:
      "A Lesson from How WebAssembly Works: a Step guide, values stacking on the operand stack on the Stage, and the WebAssembly text format beside it",
  },
  {
    slug: "how-dns-works",
    stageVideo: true,
    title: "How DNS Works",
    topics: ["Networking", "Web"],
    summary:
      "Follow one lookup from stub resolver to recursive resolver, root, TLD, and authoritative server, through referrals, TTL caches, and wire format — with dig output and zone files beside every Step.",
    modules: [
      "The Resolution Walk",
      "Records, Caching, and Negative Answers",
      "Wire Format, Transport, and Privacy",
    ],
    url: "https://how-dns-works.vercel.app",
    shotAlt:
      "A Lesson from How DNS Works: a Step guide, a TLD referral on the Stage, and the dig trace beside it",
  },
  {
    slug: "how-kubernetes-works",
    stageVideo: true,
    title: "How Kubernetes Works",
    topics: ["DevOps", "Systems"],
    summary:
      "Watch the API server, etcd, scheduler, kubelet, and ReplicaSets place Pods on Nodes, kill them, and replace them — with YAML manifests and kubectl output beside every Step.",
    modules: [
      "Desired State & Scheduling",
      "Probes, Restarts & Graceful Termination",
      "Controllers & Self-Healing Replacement",
    ],
    url: "https://how-kubernetes-works.vercel.app",
    shotAlt:
      "A Lesson from How Kubernetes Works: a Step guide, a rolling update across three Nodes on the Stage, and the Deployment YAML beside it",
  },
  {
    slug: "how-openapi-works",
    stageVideo: true,
    title: "How OpenAPI Works",
    topics: ["Web"],
    summary:
      "Watch OpenAPI 3.1 JSON documents resolve paths, serialize parameters, dereference $ref pointers, validate JSON Schema 2020-12 payloads, and drive Swagger UI and typed SDKs — with code beside every Step.",
    modules: [
      "The OpenAPI Document",
      "Schemas, References & Composition",
      "Security, Tooling & Code Generation",
    ],
    url: "https://how-openapi-works.vercel.app",
    shotAlt:
      "A Lesson from How OpenAPI Works: a Step guide, OpenAPI schema composition and discriminator routing on the Stage, and the OpenAPI YAML beside it",
  },
  {
    slug: "how-firebase-works",
    stageVideo: true,
    title: "How Firebase Works",
    topics: ["Web", "Systems"],
    summary:
      "Watch Cloud Firestore, composite indexes, offline sync, Auth ID tokens, Security Rules, transactions, and Cloud Functions work step by step — with code beside every Step.",
    modules: [
      "Cloud Firestore & Indexed Queries",
      "Firebase Auth & Security Rules",
      "Atomic Operations & Event-Driven Functions",
    ],
    url: "https://how-firebase-works.vercel.app",
    shotAlt:
      "A Lesson from How Firebase Works: a Step guide, Firestore transactions and batched writes on the Stage, and the TypeScript SDK code beside it",
  },
  {
    slug: "how-effectjs-works",
    stageVideo: true,
    title: "How EffectJS Works",
    topics: ["Web"],
    summary:
      "Watch lazy Effect<A, E, R> blueprints, typed error channels, Layer graphs, Scopes, and structured Fiber concurrency run step by step — with code beside every Step.",
    modules: [
      "Effects, Generators & Fibers",
      "Requirements, Context & Layers",
      "Structured Concurrency & Interruption",
    ],
    url: "https://how-effectjs-works.vercel.app",
    shotAlt:
      "A Lesson from How EffectJS Works: a Step guide, racing Fibers and fail-fast interruption on the Stage, and the TypeScript code beside it",
  },
  {
    slug: "how-tailscale-works",
    stageVideo: true,
    title: "How Tailscale Works",
    topics: ["Networking", "DevOps"],
    summary:
      "Watch control-plane NetMaps, Quad100 MagicDNS, STUN/DISCO/DERP NAT traversal, Birthday Paradox probing, and distributed ACL Packet Filters run step by step — with config and code beside every Step.",
    modules: [
      "Control Plane, Keys & the Mesh",
      "NAT Traversal, DISCO & DERP",
      "Distributed Policy & Edge Routing",
    ],
    url: "https://how-tailscale-works.vercel.app",
    shotAlt:
      "A Lesson from How Tailscale Works: a Step guide, DERP relays and NAT hole-punching on the Stage, and the code beside it",
  },
  {
    slug: "how-terraform-works",
    stageVideo: true,
    title: "How Terraform Works",
    topics: ["DevOps"],
    summary:
      "Watch Terraform turn HCL blocks into a dependency DAG, drive provider plugins over gRPC, compute three-way state diffs, and lock remote backends — with HCL beside every Step.",
    modules: [
      "Configuration, Providers & the Resource Graph",
      "State, Refresh & the Plan/Apply Engine",
      "Remote State, Locking & Safe Refactoring",
    ],
    url: "https://how-terraform-works.vercel.app",
    shotAlt:
      "A Lesson from How Terraform Works: a Step guide, HCL resource nodes and dependency graph on the Stage, and the HCL code beside it",
  },
  {
    slug: "how-cloudflare-pages-works",
    stageVideo: true,
    title: "How Cloudflare Pages Works",
    topics: ["DevOps", "Web"],
    summary:
      "Watch Git pushes compile into immutable deployments, see _redirects and _headers evaluate in order, and trace Pages Functions and middleware at the edge — with code beside every Step.",
    modules: [
      "Git Builds & Immutable Deployments",
      "Static Serving, Routing & Edge Rules",
      "Pages Functions & Edge Execution",
    ],
    url: "https://how-cloudflare-pages-works.vercel.app",
    shotAlt:
      "A Lesson from How Cloudflare Pages Works: a Step guide, Git-to-edge build pipeline on the Stage, and the config beside it",
  },
  {
    slug: "how-sentry-works",
    stageVideo: true,
    title: "How Sentry Works",
    topics: ["DevOps", "Web"],
    summary:
      "Watch how Sentry captures errors, packs Envelopes, scrubs PII in Relay, symbolicates source maps, groups issues, and traces distributed performance — with code beside every Step.",
    modules: [
      "Capturing & Shipping Errors",
      "Issue Grouping & Alerting",
      "Distributed Tracing & Performance",
    ],
    url: "https://how-sentry-works.vercel.app",
    shotAlt:
      "A Lesson from How Sentry Works: a Step guide, Envelopes and Relay ingestion on the Stage, and the code beside it",
  },
  {
    slug: "how-rust-ownership-works",
    stageVideo: true,
    title: "How Rust Ownership Works",
    topics: ["Systems"],
    summary:
      "Watch stack frames, heap buffers, moves, shared and mutable borrows, and compile-time lifetimes guarantee memory safety in Rust — with Rust code beside every Step.",
    modules: ["Ownership", "Borrowing & References", "Lifetimes"],
    url: "https://how-rust-ownership-works.vercel.app",
    shotAlt:
      "A Lesson from How Rust Ownership Works: a Step guide, stack frames, heap buffers and shared references on the Stage, and the Rust code beside it",
  },
  {
    slug: "how-grpc-works",
    stageVideo: true,
    title: "How gRPC Works",
    topics: ["Networking", "Systems"],
    summary:
      "Watch Protobuf wire bytes, HTTP/2 stream multiplexing, streaming modes, deadlines, retries, and L7 load balancing run step by step — with .proto and code beside every Step.",
    modules: [
      "Contracts & Protobuf Wire Format",
      "HTTP/2 Framing & RPC Patterns",
      "Deadlines, Channels & Production Resilience",
    ],
    url: "https://how-grpc-works.vercel.app",
    shotAlt:
      "A Lesson from How gRPC Works: a Step guide, multiplexed HTTP/2 streams on the Stage, and the code beside it",
  },
  {
    slug: "how-go-concurrency-works",
    stageVideo: true,
    title: "How Go Concurrency Works",
    topics: ["Systems"],
    summary:
      "Watch goroutines, the G-M-P scheduler, channel ring buffers, and select statements run step by step — with short Go code beside every Step.",
    modules: [
      "Goroutines & the GMP Scheduler",
      "Channels Under the Hood",
      "Select & Coordination Patterns",
    ],
    url: "https://how-go-concurrency-works.vercel.app",
    shotAlt:
      "A Lesson from How Go Concurrency Works: a Step guide, worker pool channels and goroutines on the Stage, and the Go code beside it",
  },
  {
    slug: "how-vuejs-works",
    stageVideo: true,
    title: "How Vue.js Works",
    topics: ["Web"],
    summary:
      "Watch Proxies track dependencies, the template compiler stamp PatchFlags and flatten Block Trees, and the renderer diff keyed lists and flush microtasks — with Vue code beside every Step.",
    modules: [
      "Reactivity Engine",
      "Template Compiler & Render Functions",
      "Virtual DOM Renderer & Async Scheduler",
    ],
    url: "https://how-vuejs-works.vercel.app",
    shotAlt:
      "A Lesson from How Vue.js Works: a Step guide, reactive refs and lazy computed caching on the Stage, and the Vue code beside it",
  },
  {
    slug: "how-zod-validation-works",
    stageVideo: true,
    title: "How Zod Validation Works",
    topics: ["Web"],
    summary:
      "Watch unknown inputs travel through Zod v4 schemas, type gates, constraint checks, unknown key policies, coercion, and transforms — with TypeScript code beside every Step.",
    modules: [
      "Schemas & Parsing",
      "Nested Structures, Paths & Errors",
      "Coercion, Transforms & Refinements",
    ],
    url: "https://how-zod-validation-works.vercel.app",
    shotAlt:
      "A Lesson from How Zod Validation Works: a Step guide, object key policies and parsing gates on the Stage, and the TypeScript code beside it",
  },
  {
    slug: "how-ai-models-are-trained",
    stageVideo: true,
    title: "How AI Models Are Trained",
    topics: ["AI"],
    summary:
      "Watch weights, gradients, mixed-precision memory, pretraining, LoRA, and DPO move through real PyTorch training steps — with Python code beside every Step.",
    modules: [
      "The Training Loop",
      "Scaling Training",
      "From Base Model to Assistant",
    ],
    url: "https://how-ai-models-are-trained.vercel.app",
    shotAlt:
      "A Lesson from How AI Models Are Trained: a Step guide, forward pass tensors and loss computation on the Stage, and the PyTorch code beside it",
  },
  {
    slug: "how-jit-compiler-works",
    stageVideo: true,
    title: "How a JIT Compiler Works",
    topics: ["Systems", "Web"],
    summary:
      "Watch bytecode warm up through compilation tiers, hidden classes lock into inline caches, and speculative type guards speed up or bail out — with code beside every Step.",
    modules: [
      "From Source to Tiered Machine Code",
      "Shapes, Inline Caches & Feedback",
      "Speculative Optimisation & Deoptimisation",
    ],
    url: "https://how-jit-compiler-works.vercel.app",
    shotAlt:
      "A Lesson from How a JIT Compiler Works: a Step guide, bytecode interpreter and tiered JIT compiler on the Stage, and the JavaScript code beside it",
  },
  {
    slug: "how-svelte-works",
    stageVideo: true,
    title: "How Svelte Works",
    topics: ["Web"],
    summary:
      "Watch the Svelte 5 compiler turn components into cloned DOM templates, fine-grained runes signal graphs, and direct DOM updates — with Svelte code beside every Step.",
    modules: ["The compiler", "Runes and signals", "Blocks and the DOM"],
    url: "https://how-svelte-works.vercel.app",
    shotAlt:
      "A Lesson from How Svelte Works: a Step guide, compiled templates and DOM cloning on the Stage, and the Svelte code beside it",
  },
  {
    slug: "how-music-recognition-works",
    stageVideo: true,
    title: "How Music Recognition Works",
    topics: ["Systems"],
    summary:
      "Watch microphone audio turn into spectrograms, constellation peaks, combinatorial hash pairs, and time-offset histograms that match songs in milliseconds — with code beside every Step.",
    modules: [
      "From Sound Wave to Constellation",
      "Inverted Index & Time-Coherent Matching",
      "Always-On On-Device Recognition",
    ],
    url: "https://how-music-recognition-works.vercel.app",
    shotAlt:
      "A Lesson from How Music Recognition Works: a Step guide, STFT spectrogram and constellation peaks on the Stage and the TypeScript code below",
  },
  {
    slug: "how-grok-bots-work",
    stageVideo: true,
    title: "How Grok Bots Work",
    topics: ["AI"],
    summary:
      "Watch Grok Bots run multi-step workflows on persistent cloud computers, connect tools over MCP, isolate OAuth credentials, and coordinate in multi-bot squads — with code beside every Step.",
    modules: [
      "The Persistent Cloud Computer",
      "Tools, MCP, and Credential Boundaries",
      "Multi-Bot Squads and Human Handoffs",
    ],
    url: "https://how-grok-bots-work.vercel.app",
    shotAlt:
      "A Lesson from How Grok Bots Work: a Step guide, the persistent cloud VM and tool execution loop on the Stage and the code below",
  },
  {
    slug: "how-ffmpeg-video-compression-works",
    stageVideo: true,
    title: "How FFmpeg Video Compression Works",
    topics: ["Systems"],
    summary:
      "Watch FFmpeg and H.264 shrink raw YUV pixels into bitstreams through macroblocks, DCT quantization, motion vectors, I/P/B GOPs, and CRF rate control — with commands and code beside every Step.",
    modules: [
      "Spatial Compression: Pixels to Quantized Blocks",
      "Temporal Compression: Motion & GOPs",
      "Rate Control, Presets & the FFmpeg Pipeline",
    ],
    url: "https://how-ffmpeg-video-compression-works.vercel.app",
    shotAlt:
      "A Lesson from How FFmpeg Video Compression Works: a Step guide, the FFmpeg filtergraph and transcode loop on the Stage and the command below",
  },
  {
    slug: "how-javascript-closures-work",
    stageVideo: true,
    title: "How JavaScript Closures Work",
    topics: ["Web"],
    summary:
      "Watch JavaScript closures capture lexical environment bindings, outlive call frames on the heap, and behave in loops, stale references, TDZ, and memory retention — with JS beside every Step.",
    modules: [
      "Lexical Scope & Environments",
      "Loops, Mutations & Traps",
      "Patterns & Memory in Practice",
    ],
    url: "https://how-javascript-closures-work.vercel.app",
    shotAlt:
      "A Lesson from How JavaScript Closures Work: a Step guide, lexical environment records and heap closures on the Stage and the JavaScript below",
  },
  {
    slug: "how-speech-to-text-works",
    stageVideo: true,
    title: "How Speech-to-Text Works",
    topics: ["AI"],
    summary:
      "Watch speech-to-text turn raw sound waves into transcripts through framing, log-Mel spectrograms, Conformer self-attention, CTC blank alignment, and beam decoding — with Python beside every Step.",
    modules: [
      "From Sound Waves to Spectrograms",
      "Acoustic Models & Alignment",
      "Decoding Speech into Text",
    ],
    url: "https://how-speech-to-text-works.vercel.app",
    shotAlt:
      "A Lesson from How Speech-to-Text Works: a Step guide, Conformer encoder blocks and acoustic attention on the Stage and the Python below",
  },
  {
    slug: "how-vpn-tunnels-work",
    stageVideo: true,
    title: "How VPN Tunnels Work",
    topics: ["Networking"],
    summary:
      "Watch WireGuard encapsulate IP packets in UDP, route by public key via Cryptokey Routing, complete 1-RTT Noise handshakes, and roam seamlessly across NAT — with configs and code beside every Step.",
    modules: [
      "Tunnel & Routing",
      "Handshake & Encryption",
      "Sessions, Roaming & NAT",
    ],
    url: "https://how-vpn-tunnels-work.vercel.app",
    shotAlt:
      "A Lesson from How VPN Tunnels Work: a Step guide, Cryptokey Routing and AllowedIPs packet matching on the Stage and the config below",
  },
  {
    slug: "how-mcp-works",
    stageVideo: true,
    title: "How MCP Works",
    topics: ["AI"],
    summary:
      "Watch the Model Context Protocol on the wire: Hosts, Clients, and Servers negotiating JSON-RPC 2.0 handshakes, tools, resources, prompts, and stdio/HTTP transports — with payloads beside every Step.",
    modules: [
      "Architecture & Handshake",
      "Server Primitives",
      "Transports & Control Flow",
    ],
    url: "https://how-mcp-works.vercel.app",
    shotAlt:
      "A Lesson from How MCP Works: a Step guide, Host, Client, and Server JSON-RPC message flows on the Stage and the protocol payload below",
  },
  {
    slug: "how-graphql-works",
    stageVideo: true,
    title: "How GraphQL Works",
    topics: ["Web"],
    summary:
      "Watch GraphQL parse queries, validate against schemas, walk resolver trees, bubble Non-Null errors, and batch N+1 database lookups in one microtask tick with DataLoader — with code beside every Step.",
    modules: [
      "The Request Pipeline",
      "Execution & Resolution",
      "Performance & Batching",
    ],
    url: "https://how-graphql-works.vercel.app",
    shotAlt:
      "A Lesson from How GraphQL Works: a Step guide, DataLoader microtask batching across resolvers on the Stage and the GraphQL query below",
  },
  {
    slug: "how-netflix-works",
    stageVideo: true,
    title: "How Netflix Works",
    topics: ["Systems", "Networking"],
    summary:
      "Watch studio video split into per-shot VMAF convex-hull encodes on Cosmos, recommendations balance offline, nearline, and online tiers, and Open Connect appliances stream bytes from inside your ISP — with TypeScript beside every Step.",
    modules: [
      "Video Processing Pipeline",
      "Personalization & Recommendation",
      "Open Connect CDN & Playback",
    ],
    url: "https://how-netflix-works.vercel.app",
    shotAlt:
      "A Lesson from How Netflix Works: a Step guide, per-shot encoding pods and VQS VMAF scoring on the Stage and the TypeScript optimizer below",
  },
  {
    slug: "how-browser-rendering-works",
    stageVideo: true,
    title: "How Browser Rendering Works",
    topics: ["Web"],
    summary:
      "Watch bytes travel through Blink's Main Thread, LayoutNG, Paint, the Compositor Thread (cc), and Viz 256×256 GPU tiles to meet the 16.67 ms VSync budget — with HTML, CSS, and JS beside every Step.",
    modules: [
      "Parsing, Style & Layout",
      "Paint, Layers & Commit",
      "Tiling, Raster & the Frame Budget",
    ],
    url: "https://how-browser-rendering-works.vercel.app",
    shotAlt:
      "A Lesson from How Browser Rendering Works: a Step guide, the 256×256 Tile Queue and Skia GPU Rasterizer on the Stage and the CSS below",
  },
  {
    slug: "how-github-actions-works",
    stageVideo: true,
    title: "How GitHub Actions Works",
    topics: ["DevOps"],
    summary:
      "Watch events trigger workflows, jobs fan out across ephemeral runners, expressions interpolate before the shell starts, and token and OIDC boundaries hold — with real workflow YAML beside every Step.",
    modules: [
      "Events, Workflows & the Job Graph",
      "Expressions, Contexts & Execution Control",
      "Artifacts, Caches & Security Boundaries",
    ],
    url: "https://how-github-actions-works.vercel.app",
    shotAlt:
      "A Lesson from How GitHub Actions Works: a Step guide, ephemeral runner VMs and DAG edges on the Stage and the workflow YAML below",
  },
  {
    slug: "how-stripe-works",
    stageVideo: true,
    title: "How Stripe Works",
    topics: ["Web", "Systems"],
    summary:
      "Watch double-entry fund flows drain clearing vessels, power Data Quality scores, and drive immutable two-phase repairs — with runnable TypeScript beside every Step.",
    modules: [
      "Ledger & Double-Entry Fund Flows",
      "The Data Quality Platform",
      "Investigation, Attribution & Immutable Repair",
    ],
    url: "https://how-stripe-works.vercel.app",
    shotAlt:
      "A Lesson from How Stripe Works: a Step guide, double-entry clearing vessels and settlement rails on the Stage and the TypeScript simulation below",
  },
  {
    slug: "how-gitlab-works",
    stageVideo: true,
    title: "How GitLab Works",
    topics: ["DevOps"],
    summary:
      "Watch Workhorse bypass Puma, trace Git pushes through Gitaly and Praefect, and see Runners pull CI/CD jobs, with real protocol traces beside every Step.",
    modules: [
      "Handling requests",
      "Storing and serving Git",
      "Running CI/CD pipelines",
    ],
    url: "https://how-gitlab-works.vercel.app",
    shotAlt:
      "A Lesson from How GitLab Works: a Step guide, NGINX, Workhorse and Puma on the Stage and the protocol trace below",
  },
  {
    slug: "how-cloudflare-works",
    stageVideo: true,
    title: "How Cloudflare Works",
    topics: ["Networking", "Web"],
    summary:
      "Follow a request across Cloudflare's global edge: BGP Anycast, Unimog L4 load balancing, eBPF/XDP DDoS absorption, Pingora, tiered caching, V8 isolates and Durable Objects.",
    modules: [
      "The Global Edge Network",
      "The Rust Proxy Chain",
      "Serverless Edge & Cloudflare on Cloudflare",
    ],
    url: "https://how-cloudflare-works.vercel.app",
    shotAlt:
      "A Lesson from How Cloudflare Works: a Step guide, edge servers and TCP flows on the Stage and the code below",
  },
  {
    slug: "how-discord-works",
    stageVideo: true,
    title: "How Discord Works",
    topics: ["Systems", "Networking"],
    summary:
      "Watch how Discord stores and indexes trillions of messages: Snowflake IDs, 10-day buckets, ScyllaDB, Rust request coalescing, Elasticsearch cells and dimensional sharding.",
    modules: [
      "Storing Trillions of Messages",
      "Rust Data Services & Request Coalescing",
      "Indexing Trillions of Messages",
    ],
    url: "https://how-discord-works.vercel.app",
    shotAlt:
      "A Lesson from How Discord Works: a Step guide, Rust request coalescing and ScyllaDB on the Stage and the code below",
  },
  {
    slug: "how-rabbitmq-works",
    stageVideo: true,
    title: "How RabbitMQ Works",
    topics: ["Systems"],
    summary:
      "Follow messages from producers through exchanges and bindings into queues: direct, fanout and topic routing, competing consumers, acks, prefetch, dead-letter exchanges and quorum queues.",
    modules: [
      "Routing & Exchanges",
      "Queues & Consumers",
      "Durability & Channels",
    ],
    url: "https://how-rabbitmq-works.vercel.app",
    shotAlt:
      "A Lesson from How RabbitMQ Works: a Step guide, exchanges routing messages into queues on the Stage and the code below",
  },
  {
    slug: "how-kafka-works",
    stageVideo: true,
    title: "How Kafka Works",
    topics: ["Systems"],
    summary:
      "Watch Gregor stamp every Record with an Offset and file it in the log: Partitions, Consumer groups, rebalancing and replication, with the real output of a Kafka broker beside every Step.",
    modules: ["The log", "Consumer groups", "Replication"],
    url: "https://how-kafka-works.vercel.app",
    shotAlt:
      "A Lesson from How Kafka Works: a Step guide, Records in a Partition log on the Stage and the Kafka command output below",
  },
  {
    slug: "how-sqlite-works",
    stageVideo: true,
    title: "How SQLite Works",
    topics: ["Systems"],
    summary:
      "Watch a query travel from your app to one file of Pages: B-trees, indexes, bytecode and the journal, with short SQL beside every Step.",
    modules: [
      "From SQL to the file",
      "Tables and indexes are B-trees",
      "Transactions and the journal",
    ],
    url: "https://how-sqlite-works.vercel.app",
    shotAlt:
      "A Lesson from How SQLite Works: a Step guide, a B-tree of Pages on the Stage and the SQL below",
  },
  {
    slug: "how-nginx-works",
    stageVideo: true,
    title: "How Nginx Works",
    topics: ["Systems", "Networking", "DevOps"],
    summary:
      "Follow a request through a telephone exchange: how nginx answers many connections with one Worker, picks the Server block and Location, proxies to App servers and balances load, with the configuration beside every Step.",
    modules: ["Answering a request", "Reverse proxy", "Load balancing"],
    url: "https://how-nginx-works.vercel.app",
    shotAlt:
      "A Lesson from How Nginx Works: a Step guide, a request travelling through the exchange to App servers on the Stage and the nginx configuration below",
  },
  {
    slug: "how-mongodb-works",
    stageVideo: true,
    title: "How MongoDB Works",
    topics: ["Systems"],
    summary:
      "Follow Documents into a Collection, see how an Index spares MongoDB a full scan, and watch an aggregation pipeline reshape them, with a mongosh session beside every Step.",
    modules: ["Documents and collections", "Indexes", "Aggregation pipeline"],
    url: "https://how-mongodb-works.vercel.app",
    shotAlt:
      "A Lesson from How MongoDB Works: a Step guide, an Index beside the stored Documents on the Stage and the mongosh session below",
  },
  {
    slug: "how-redis-works",
    stageVideo: true,
    title: "How Redis Works",
    topics: ["Systems"],
    summary:
      "Watch how Redis serves one Command at a time, packs its data types in memory, and expires or evicts Keys, with a redis-cli session beside every Step.",
    modules: ["One server, one thread", "Data types", "Expiry and eviction"],
    url: "https://how-redis-works.vercel.app",
    shotAlt:
      "A Lesson from How Redis Works: a Step guide, the expiry sweep on the Stage and the redis-cli session below",
  },
  {
    slug: "how-superpowers-works",
    stageVideo: true,
    title: "How Superpowers Works",
    topics: ["Skills", "AI"],
    summary:
      "See why your coding agent stops to ask first: Superpowers skills that fire on their own, design docs and plans, red-then-green tests, a fresh subagent per task and evidence before claims.",
    modules: [
      "Skills that fire themselves",
      "From idea to plan",
      "Build, prove, land",
    ],
    url: "https://how-superpowers-works.vercel.app",
    shotAlt:
      "A Lesson from How Superpowers Works: a Step guide, the canal locks on the Stage and the skill text below",
  },
  {
    slug: "how-pstack-works",
    stageVideo: true,
    title: "How pstack Works",
    topics: ["Skills", "AI"],
    summary:
      "Follow one request through pstack's agent skills: routing to a playbook, a Lead and its Delegates, worktrees, arena and swarm runs, repro-first fixes and proof before the PR.",
    modules: ["The front door", "One Lead, many agents", "Prove it, then ship"],
    url: "https://how-pstack-works.vercel.app",
    shotAlt:
      "A Lesson from How pstack Works: a Step guide, the control tower on the Stage and the skill text below",
  },
  {
    slug: "how-mattpocock-skills-work",
    stageVideo: true,
    title: "How Matt Pocock's Skills Work",
    topics: ["Skills", "AI"],
    summary:
      "Follow an idea through Matt Pocock's agent skills: grilling, a shared language, specs, tickets, test-driven implementation and code review.",
    modules: [
      "The toolkit",
      "Grilling: align before you build",
      "From spec to merged code",
      "Closing the loop",
      "On-ramps",
      "Codebase health",
      "Phase boundaries",
    ],
    url: "https://how-mattpocock-skills-work.vercel.app",
    shotAlt:
      "A Lesson from How Matt Pocock's Skills Work: a Step guide beside an animated Stage",
  },
  {
    slug: "how-git-works",
    stageVideo: true,
    title: "How Git Works",
    topics: ["Systems", "DevOps"],
    summary:
      "Watch Git store your files as objects, move branches, merge, rebase, undo and rewrite history, in a real repository with real commit IDs.",
    modules: [
      "Foundations",
      "Branches",
      "Merging",
      "Remotes",
      "Undoing mistakes",
      "Rewriting history",
      "Inside .git",
    ],
    url: "https://learn-how-git-works.vercel.app",
    shotAlt:
      "A Lesson from How Git Works: a Step guide, the commit graph on the Stage and the terminal below",
  },
  {
    slug: "how-containers-work",
    stageVideo: true,
    title: "How Containers Work",
    topics: ["Systems", "DevOps"],
    summary:
      "Watch Images get built, Containers start and Pods find a Node: namespaces, cgroups, Layers, networking and Kubernetes scheduling.",
    modules: [
      "What a container is",
      "Images",
      "Running containers",
      "Container networking",
      "Kubernetes basics",
      "Kubernetes scheduling",
      "Kubernetes networking",
    ],
    url: "https://how-containers-work.vercel.app",
    shotAlt:
      "A Lesson from How Containers Work: a Step guide, the Layer stack on the Stage and the Dockerfile below",
  },
  {
    slug: "how-llms-work",
    stageVideo: true,
    title: "How LLMs Work",
    topics: ["AI"],
    summary:
      "Follow your text through a large language model: Tokens, embeddings, attention, the transformer block, sampling and fast generation.",
    modules: [
      "What a language model does",
      "Tokens",
      "Embeddings",
      "Attention",
      "The transformer block",
      "Picking the next token",
      "Generating fast",
    ],
    url: "https://learn-how-llms-work.vercel.app",
    shotAlt:
      "A Lesson from How LLMs Work: a Step guide, trays of attention scores and weights either side of a softmax machine on the Stage, and the Python below",
  },
  {
    slug: "how-event-loop-works",
    stageVideo: true,
    title: "How the Event Loop Works",
    topics: ["Web"],
    summary:
      "Watch JavaScript decide what runs next: the call stack, tasks and microtasks, promises, rendering, Node's phases, the thread pool and workers.",
    modules: [
      "The stack and the runtime",
      "Tasks and the loop",
      "Microtasks and promises",
      "In the browser",
      "Node's event loop",
      "Off the main thread",
    ],
    url: "https://how-event-loop-works.vercel.app",
    shotAlt:
      "A Lesson from How the Event Loop Works: the Stage with the Call stack, the Runtime, the Task and Microtask queues and the code below",
  },
  {
    slug: "inside-ai-agents",
    stageVideo: true,
    title: "Inside AI Agents",
    topics: ["AI"],
    summary:
      "Follow every Message between your code, the Model and its Tools: model calls, the agent loop, tools, context, RAG, MCP and sub-agents.",
    modules: [
      "Foundations",
      "The Agent Loop",
      "Context",
      "Retrieval",
      "MCP",
      "Multi-agent",
    ],
    url: "https://inside-ai-agents.vercel.app",
    shotAlt:
      "A Lesson from Inside AI Agents: the animated Stage with the agent loop code beside it",
  },
  {
    slug: "how-react-works",
    stageVideo: true,
    title: "How React Works",
    topics: ["Web"],
    summary:
      "Watch React render, diff and commit: JSX, rendering, reconciliation, state, hooks and effects, with the component's code beside every Step.",
    modules: [
      "Describing the UI",
      "Adding Interactivity",
      "Managing State",
      "Escape Hatches",
      "Performance",
      "Fiber",
      "Concurrent React",
      "Server",
    ],
    url: "https://learn-how-react-works.vercel.app",
    shotAlt:
      "A Lesson from How React Works: a Step guide, the animated Stage and the code panel",
  },
]

/** Courses in progress, shown as titles only until they deploy. */
export const UPCOMING: string[] = []
