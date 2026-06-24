import type { DashboardModule } from "@personal-dashboard/schemas";

export const modules: DashboardModule[] = [
  {
    id: "todos",
    name: "Todos",
    description: "Personal tasks and commitments",
    status: "enabled",
    navigationOrder: 10,
    dataScope: ["TodoItem"]
  },
  {
    id: "epiphanies",
    name: "Epiphanies",
    description: "Captured realizations and ideas",
    status: "enabled",
    navigationOrder: 20,
    dataScope: ["EpiphanyEntry"]
  },
  {
    id: "watch",
    name: "To Watch",
    description: "Movies and shows worth coming back to",
    status: "enabled",
    navigationOrder: 30,
    dataScope: ["WatchItem"]
  },
  {
    id: "guitar",
    name: "Guitar",
    description: "Practice, repertoire, and learning goals",
    status: "roadmap",
    navigationOrder: 40,
    dataScope: ["GuitarPracticeSession", "GuitarLearningGoal"]
  },
  {
    id: "music",
    name: "Music",
    description: "Listening notes and discoveries",
    status: "roadmap",
    navigationOrder: 50,
    dataScope: ["MusicListeningItem"]
  },
  {
    id: "agent",
    name: "Agent",
    description: "Guarded local project assistance",
    status: "roadmap",
    navigationOrder: 60,
    dataScope: ["AgentSession"]
  }
].sort((a, b) => a.navigationOrder - b.navigationOrder);
