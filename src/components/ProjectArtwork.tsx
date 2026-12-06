type Props = {
  slug: string;
  title: string;
};

function MstArtwork() {
  return (
    <svg viewBox="0 0 600 360" role="img" aria-label="Conceptual illustration of clustering shapes and selected graph connections">
      <rect className="art-bg" width="600" height="360" />
      <path className="art-line-muted" d="M92 101 146 136 190 96 237 138 280 101M92 101 112 174 146 136 161 207 190 96 204 178 237 138 250 210 280 101" />
      <path className="art-line" d="M92 101 146 136 190 96 237 138 280 101M112 174 161 207 204 178 250 210" />
      <g className="art-node">
        <circle cx="92" cy="101" r="6" /><circle cx="146" cy="136" r="6" />
        <circle cx="190" cy="96" r="6" /><circle cx="237" cy="138" r="6" />
        <circle cx="280" cy="101" r="6" /><circle cx="112" cy="174" r="6" />
        <circle cx="161" cy="207" r="6" /><circle cx="204" cy="178" r="6" />
        <circle cx="250" cy="210" r="6" />
      </g>
      <path className="art-line-muted" d="M360 116c30-36 81-33 99 0 15 28-14 56-46 54-35-2-45 33-14 47 30 14 67-8 92-31M371 180c-26-21-19-58 10-69 31-12 70 17 74 48" />
      <circle className="art-fill" cx="492" cy="94" r="20" />
      <circle className="art-line" cx="492" cy="94" r="38" />
      <circle className="art-line-muted" cx="492" cy="94" r="58" />
      <text className="art-copy" x="48" y="293">GRAPH CONNECTIONS</text>
      <text className="art-copy" x="350" y="293">DATA SHAPES</text>
    </svg>
  );
}

function PlacementArtwork() {
  return (
    <svg viewBox="0 0 600 360" role="img" aria-label="Conceptual PlacementOS system diagram linking a priority list with four review boxes">
      <rect className="art-bg" width="600" height="360" />
      <text className="art-copy" x="54" y="65">STUDY PRIORITY</text>
      <rect className="art-fill" x="54" y="92" width="190" height="56" />
      <rect className="art-node" x="72" y="108" width="10" height="10" />
      <path className="art-line" d="M94 113h120M72 127h10M94 132h95" />
      <rect className="art-node" x="72" y="169" width="10" height="10" />
      <path className="art-line-muted" d="M94 174h95M72 188h10M94 193h120" />
      <rect className="art-node" x="72" y="230" width="10" height="10" />
      <path className="art-line-muted" d="M94 235h120M72 249h10M94 254h95" />
      <path className="art-line" d="M274 173h74m-14-14 14 14-14 14" />
      <text className="art-copy" x="365" y="65">SPACED REPETITION</text>
      <g>
        <rect className="art-node" x="365" y="102" width="72" height="64" />
        <rect className="art-node" x="455" y="102" width="72" height="64" />
        <rect className="art-node" x="365" y="188" width="72" height="64" />
        <rect className="art-fill" x="455" y="188" width="72" height="64" />
      </g>
      <g className="art-copy" textAnchor="middle">
        <text x="401" y="140">1</text><text x="491" y="140">2</text>
        <text x="401" y="226">3</text><text x="491" y="226">4</text>
      </g>
      <path className="art-line-muted" d="M401 166v22M437 134h18M491 166v22M437 220h18" />
    </svg>
  );
}

function PomoArtwork() {
  return (
    <svg viewBox="0 0 600 360" role="img" aria-label="Conceptual timer, task list, and session calendar illustration">
      <rect className="art-bg" width="600" height="360" />
      <circle className="art-line-muted" cx="178" cy="178" r="100" />
      <circle className="art-line" cx="178" cy="178" r="79" strokeDasharray="320 180" transform="rotate(-90 178 178)" />
      <path className="art-line" d="M178 108v70l45 25" />
      <path className="art-line-muted" d="M156 55h44M178 55v20" />
      <circle className="art-fill" cx="178" cy="178" r="8" />
      <text className="art-copy" x="137" y="304">FOCUS TIMER</text>
      <rect className="art-node" x="330" y="78" width="205" height="108" />
      <path className="art-line" d="M353 111h14l5 5 9-11M393 112h116M353 145h14l5 5 9-11M393 146h91M353 168h14" />
      <text className="art-copy" x="330" y="64">TASKS</text>
      <rect className="art-node" x="330" y="217" width="205" height="90" />
      <path className="art-line-muted" d="M330 242h205M375 217v90M421 217v90M467 217v90M330 263h205M330 285h205" />
      <path className="art-line" d="M353 275h10M399 252h10M445 296h10M490 274h10" />
      <text className="art-copy" x="330" y="331">SESSION CALENDAR</text>
    </svg>
  );
}

function AsteroidsArtwork() {
  return (
    <svg viewBox="0 0 600 360" role="img" aria-label="Illustration of a small arcade ship navigating between asteroids">
      <rect className="art-bg" width="600" height="360" />
      <path className="art-line-muted" d="m138 88 22-13 25 6 13 20-8 27-23 13-27-7-11-22zM418 72l18-12 20 8 10 21-12 20-23 2-17-16zM432 230l16-10 22 5 8 20-10 17-22 2-16-15z" />
      <path className="art-line-muted" d="m242 245 14-9 16 6 5 15-10 13-17-1-9-11zM302 83l13-8 15 5 4 15-10 11-15-2-8-10z" />
      <path className="art-line" d="m286 177 29 18-31 16 7-17z" />
      <path className="art-line-muted" d="m277 219-6 10m18-7-2 12m-16-16-11 5" />
      <circle className="art-fill" cx="356" cy="165" r="3" />
      <circle className="art-fill" cx="391" cy="178" r="2" />
      <circle className="art-fill" cx="221" cy="145" r="2" />
      <text className="art-copy" x="46" y="320">PYTHON / PYGAME</text>
      <text className="art-copy" x="422" y="320">ARCADE STUDY</text>
    </svg>
  );
}

export default function ProjectArtwork({ slug, title }: Props) {
  let artwork;
  if (slug === "mst-vs-kmeans") artwork = <MstArtwork />;
  else if (slug === "placementos") artwork = <PlacementArtwork />;
  else if (slug === "pomofocus-clock") artwork = <PomoArtwork />;
  else artwork = <AsteroidsArtwork />;

  return (
    <figure className="project-art">
      {artwork}
      <figcaption className="sr-only">Conceptual illustration for {title}; not a project screenshot.</figcaption>
    </figure>
  );
}
