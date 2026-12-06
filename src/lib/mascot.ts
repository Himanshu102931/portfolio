export type MascotOutfit = "builder" | "data" | "focus" | "community" | "arcade" | "hello";
export type MascotVariant = "robot" | "cat" | "sprout" | "rocket";

export type ProjectMascot = {
  outfit: MascotOutfit;
  variant: MascotVariant;
  label: string;
};

const projectMascots: Record<string, ProjectMascot> = {
  "mst-vs-kmeans": { outfit: "data", variant: "robot", label: "DATA BOT" },
  placementos: { outfit: "builder", variant: "cat", label: "STUDY CAT" },
  "pomofocus-clock": { outfit: "focus", variant: "sprout", label: "FOCUS SPROUT" },
  asteroids: { outfit: "arcade", variant: "rocket", label: "ARCADE ROCKET" },
};

const defaultProjectMascot: ProjectMascot = {
  outfit: "builder",
  variant: "robot",
  label: "BUILD BOT",
};

export function getProjectMascot(slug: string): ProjectMascot {
  return projectMascots[slug] ?? defaultProjectMascot;
}
