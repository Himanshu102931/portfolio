export default function HeroArtwork() {
  return (
    <figure className="hero-art">
      <svg viewBox="0 0 500 430" role="img" aria-label="Diagram connecting software, algorithms, and community">
        <title>Software, algorithms, and community</title>
        <circle className="orbit" cx="250" cy="215" r="152" />
        <circle className="orbit-dash" cx="250" cy="215" r="112" />
        <path className="connector" d="M250 215 128 111m122 104 154-27m-154 27 3 151" />
        <path className="connector" d="M128 111 282 68m122 20-31 0M125 356l3-245" />
        <circle className="node" cx="250" cy="215" r="45" />
        <circle className="node-core" cx="250" cy="215" r="8" />
        <circle className="node" cx="128" cy="111" r="20" />
        <circle className="node" cx="404" cy="188" r="20" />
        <circle className="node" cx="253" cy="366" r="20" />
        <circle className="node-core" cx="128" cy="111" r="4" />
        <circle className="node-core" cx="404" cy="188" r="4" />
        <circle className="node-core" cx="253" cy="366" r="4" />
        <text className="art-caption" x="250" y="211" textAnchor="middle">HG</text>
        <text className="art-label" x="69" y="77">SOFTWARE</text>
        <text className="art-label" x="359" y="148">ALGORITHMS</text>
        <text className="art-label" x="212" y="413">COMMUNITY</text>
      </svg>
    </figure>
  );
}
