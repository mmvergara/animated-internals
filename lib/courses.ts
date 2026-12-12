import type { StaticImageData } from "next/image"

import eventLoopDark from "@/public/courses/how-event-loop-works/lesson-dark.png"
import eventLoopLight from "@/public/courses/how-event-loop-works/lesson-light.png"
import llmsDark from "@/public/courses/how-llms-work/lesson-dark.png"
import llmsLight from "@/public/courses/how-llms-work/lesson-light.png"
import agentsDark from "@/public/courses/inside-ai-agents/lesson-dark.png"
import agentsLight from "@/public/courses/inside-ai-agents/lesson-light.png"
import reactDark from "@/public/courses/how-react-works/lesson-dark.png"
import reactLight from "@/public/courses/how-react-works/lesson-light.png"

export type Course = {
  slug: string
  title: string
  summary: string
  /** Module titles, in the order the Course teaches them. */
  modules: string[]
  url: string
  shot: { light: StaticImageData; dark: StaticImageData; alt: string }
}

/** Deployed courses, newest first. */
export const COURSES: Course[] = [
  {
    slug: "how-llms-work",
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
    shot: {
      light: llmsLight,
      dark: llmsDark,
      alt: "A Lesson from How LLMs Work: a Step guide, two grids of attention scores and weights on the Stage, and the Python below",
    },
  },
  {
    slug: "how-event-loop-works",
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
    shot: {
      light: eventLoopLight,
      dark: eventLoopDark,
      alt: "A Lesson from How the Event Loop Works: the Stage with the Call stack, the Runtime, the Task and Microtask queues and the code below",
    },
  },
  {
    slug: "inside-ai-agents",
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
    shot: {
      light: agentsLight,
      dark: agentsDark,
      alt: "A Lesson from Inside AI Agents: the animated Stage with the agent loop code beside it",
    },
  },
  {
    slug: "how-react-works",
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
    shot: {
      light: reactLight,
      dark: reactDark,
      alt: "A Lesson from How React Works: a Step guide, the animated Stage and the code panel",
    },
  },
]

/** Courses in progress, shown as titles only until they deploy. */
export const UPCOMING: string[] = [
  "How Git Works",
  "How Containers Work",
]
