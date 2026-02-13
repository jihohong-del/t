export type Status = "active" | "pending" | "archived" | "review"
export type Priority = "critical" | "high" | "medium" | "low"
export type Category = "Design" | "Engineering" | "AI/ML" | "Infrastructure" | "Security" | "Audio" | "DevTools"

export interface Record {
  id: string
  title: string
  description: string
  status: Status
  priority: Priority
  assignee: string
  avatar: string
  date: string
  progress: number
  tags: string[]
  category: Category
  estimatedHours: number
  loggedHours: number
  comments: number
  attachments: number
}

export const records: Record[] = [
  {
    id: "PRJ-001",
    title: "Spatial Interface Redesign",
    description:
      "Overhaul the main interface with liquid glass components and visionOS-inspired spatial layout patterns for next-gen immersive experience.",
    status: "active",
    priority: "critical",
    assignee: "Ava Chen",
    avatar: "AC",
    date: "2026-02-10",
    progress: 72,
    tags: ["Design", "UI", "visionOS"],
    category: "Design",
    estimatedHours: 120,
    loggedHours: 86,
    comments: 14,
    attachments: 6,
  },
  {
    id: "PRJ-002",
    title: "Neural Engine Integration",
    description:
      "Connect the on-device neural processing unit for real-time inference and intelligent context-aware suggestions.",
    status: "active",
    priority: "high",
    assignee: "Marcus Reeves",
    avatar: "MR",
    date: "2026-02-08",
    progress: 58,
    tags: ["AI", "Backend", "CoreML"],
    category: "AI/ML",
    estimatedHours: 200,
    loggedHours: 116,
    comments: 22,
    attachments: 3,
  },
  {
    id: "PRJ-003",
    title: "Haptic Feedback System",
    description:
      "Implement granular haptic responses for all interactive elements to enhance spatial awareness and tactile fidelity.",
    status: "pending",
    priority: "medium",
    assignee: "Lena Park",
    avatar: "LP",
    date: "2026-02-12",
    progress: 35,
    tags: ["Hardware", "UX"],
    category: "Engineering",
    estimatedHours: 80,
    loggedHours: 28,
    comments: 8,
    attachments: 2,
  },
  {
    id: "PRJ-004",
    title: "Cloud Sync Protocol",
    description:
      "Build end-to-end encrypted synchronization layer for seamless multi-device handoff with zero-knowledge architecture.",
    status: "review",
    priority: "high",
    assignee: "Ava Chen",
    avatar: "AC",
    date: "2026-02-06",
    progress: 91,
    tags: ["Cloud", "Security", "E2EE"],
    category: "Security",
    estimatedHours: 160,
    loggedHours: 146,
    comments: 31,
    attachments: 9,
  },
  {
    id: "PRJ-005",
    title: "Ambient Sound Engine",
    description:
      "Create adaptive spatial audio system that responds to user context, environmental data, and head-tracking input.",
    status: "active",
    priority: "medium",
    assignee: "Jiro Tanaka",
    avatar: "JT",
    date: "2026-02-11",
    progress: 44,
    tags: ["Audio", "AI", "Spatial"],
    category: "Audio",
    estimatedHours: 100,
    loggedHours: 44,
    comments: 12,
    attachments: 4,
  },
  {
    id: "PRJ-006",
    title: "Gesture Recognition v2",
    description:
      "Upgrade gesture detection pipeline with sub-millimeter precision and predictive intent modeling via transformer architecture.",
    status: "archived",
    priority: "low",
    assignee: "Marcus Reeves",
    avatar: "MR",
    date: "2026-01-28",
    progress: 100,
    tags: ["Vision", "ML", "Completed"],
    category: "AI/ML",
    estimatedHours: 180,
    loggedHours: 175,
    comments: 47,
    attachments: 11,
  },
  {
    id: "PRJ-007",
    title: "Privacy Dashboard",
    description:
      "Design a transparent privacy control center with real-time data flow visualization and granular permission management.",
    status: "pending",
    priority: "critical",
    assignee: "Lena Park",
    avatar: "LP",
    date: "2026-02-13",
    progress: 18,
    tags: ["Privacy", "UI", "Compliance"],
    category: "Security",
    estimatedHours: 140,
    loggedHours: 25,
    comments: 6,
    attachments: 1,
  },
  {
    id: "PRJ-008",
    title: "Performance Profiler",
    description:
      "Build a real-time performance overlay showing GPU utilization, memory pressure, thermal state, and frame timing.",
    status: "review",
    priority: "medium",
    assignee: "Jiro Tanaka",
    avatar: "JT",
    date: "2026-02-09",
    progress: 85,
    tags: ["DevTools", "Performance", "GPU"],
    category: "DevTools",
    estimatedHours: 90,
    loggedHours: 77,
    comments: 19,
    attachments: 5,
  },
]

export const stats = [
  { label: "Active Projects", value: "12", change: "+3", trend: "up" as const, icon: "activity" as const },
  { label: "Completion Rate", value: "87%", change: "+5.2%", trend: "up" as const, icon: "target" as const },
  { label: "Open Reviews", value: "4", change: "-2", trend: "down" as const, icon: "eye" as const },
  { label: "Team Velocity", value: "94", change: "+12", trend: "up" as const, icon: "zap" as const },
]

export const teamMembers = [
  { name: "Ava Chen", initials: "AC", role: "Lead Designer", active: true },
  { name: "Marcus Reeves", initials: "MR", role: "ML Engineer", active: true },
  { name: "Lena Park", initials: "LP", role: "Privacy Lead", active: false },
  { name: "Jiro Tanaka", initials: "JT", role: "Audio Engineer", active: true },
]
