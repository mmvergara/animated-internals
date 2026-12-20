export type Course = {
  slug: string
  title: string
  summary: string
  /** Module titles, in the order the Course teaches them. */
  modules: string[]
  url: string
  /** Alt text for the Lesson screenshot the Course's own site serves at `/screens/lesson-{light,dark}.png`. */
  shotAlt: string
  /** The Course's site serves a looping clip of its Stage at `/screens/stage.mp4`; `scripts/make-clips.mjs` makes the small copy the home page plays. */
  stageVideo?: true
}

/** Deployed courses, newest first. */
export const COURSES: Course[] = [
  {
    slug: "how-music-recognition-works",
    stageVideo: true,
    title: "How Music Recognition Works",
    summary:
      "Watch microphone audio turn into spectrograms, constellation peaks, combinatorial hash pairs, and time-offset histograms that match songs in milliseconds — with code beside every Step.",
    modules: [
      "From Sound Wave to Constellation",
      "Inverted Index & Time-Coherent Matching",
      "Always-On On-Device Recognition",
    ],
    url: "https://how-music-recognition-works.vercel.app",
    shotAlt:
      "A Lesson from How Music Recognition Works: a Step guide, STFT spectrogram and constellation peaks on the Stage and the Python code below",
  },
  {
    slug: "how-grok-bots-work",
    stageVideo: true,
    title: "How Grok Bots Work",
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
