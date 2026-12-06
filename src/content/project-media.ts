export type ProjectScreenshot = {
  src: string;
  label: string;
  alt: string;
  detail?: string;
};

const projectScreenshots: Record<string, ProjectScreenshot[]> = {
  "mst-vs-kmeans": [
    {
      src: "/images/projects/mst-vs-kmeans/mst-result.webp",
      label: "MST clustering result",
      alt: "The Streamlit lab showing three colored clusters connected by a minimum spanning tree, with cut edges highlighted.",
    },
    {
      src: "/images/projects/mst-vs-kmeans/kmeans-playground.webp",
      label: "K-Means++ playground",
      alt: "The clustering playground showing sampled points and selected K-Means++ centroids.",
    },
    {
      src: "/images/projects/mst-vs-kmeans/metrics.webp",
      label: "Validation and metrics",
      alt: "A side-by-side comparison of K-Means and MST results with ARI, silhouette, runtime, and other metrics.",
    },
  ],
  placementos: [
    {
      src: "/images/projects/placementos/home.webp",
      label: "Learning dashboard",
      alt: "PlacementOS home page with its learning-path introduction, first lesson, and curriculum architecture diagram.",
      detail: "The next lesson appears beside the curriculum map, connecting today's task to the wider plan.",
    },
    {
      src: "/images/projects/placementos/paths.webp",
      label: "Study paths",
      alt: "PlacementOS paths page featuring computer science, frontend, backend, and full-stack learning tracks.",
      detail: "Computer science, frontend, backend, and full-stack paths offer different ways into the roadmap.",
    },
    {
      src: "/images/projects/placementos/catalog.webp",
      label: "Topic catalog",
      alt: "PlacementOS topic catalog with module and lesson counts and an open-access learning policy.",
      detail: "Module and lesson counts make the open-access catalog easier to scan.",
    },
  ],
  "pomofocus-clock": [
    {
      src: "/images/projects/pomofocus/timer.webp",
      label: "Focus timer",
      alt: "PomoFocus timer screen with a 25-minute session and controls on a dark green background.",
      detail: "A 25-minute focus session with its controls kept in view.",
    },
    {
      src: "/images/projects/pomofocus/tasks.webp",
      label: "Tasks and goals",
      alt: "PomoFocus task panel with priority, recurrence, subtasks, and task filters.",
      detail: "Priority, recurrence, subtasks, and filters keep task context close to the timer.",
    },
    {
      src: "/images/projects/pomofocus/calendar.webp",
      label: "Session calendar",
      alt: "PomoFocus calendar panel showing the month view and daily focus-session history.",
      detail: "The month view makes past focus sessions visible day by day.",
    },
    {
      src: "/images/projects/pomofocus/stats.webp",
      label: "Focus statistics",
      alt: "PomoFocus statistics panel showing focus time, sessions, streak, and recent activity.",
      detail: "Focus time, sessions, streak, and recent activity provide a simple review of past work.",
    },
  ],
  asteroids: [
    {
      src: "/images/projects/asteroids/gameplay.webp",
      label: "Gameplay",
      alt: "A frame from the Pygame Asteroids game with the player ship and outlined asteroids.",
    },
    {
      src: "/images/projects/asteroids/gameplay-02.webp",
      label: "Gameplay · frame 2",
      alt: "A second gameplay frame showing the player ship between several asteroids.",
    },
    {
      src: "/images/projects/asteroids/gameplay-03.webp",
      label: "Gameplay · frame 3",
      alt: "A third gameplay frame with asteroids moving around the player ship.",
    },
  ],
};

export function getProjectScreenshots(slug: string): ProjectScreenshot[] {
  const screenshots = projectScreenshots[slug];
  if (!screenshots) {
    throw new Error(`Missing project screenshots for "${slug}".`);
  }
  return screenshots;
}
