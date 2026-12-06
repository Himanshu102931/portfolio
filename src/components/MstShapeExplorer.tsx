"use client";

import { useState } from "react";

const shapes = ["Gaussian blobs", "Two moons", "Concentric circles"] as const;
type Shape = (typeof shapes)[number];
type Point = readonly [number, number];

const blobPoints: Point[] = [
  [112, 145], [137, 183], [154, 127], [174, 166], [195, 139], [209, 195],
  [236, 155], [252, 183], [166, 211], [126, 219], [207, 114], [234, 224],
  [371, 137], [397, 179], [420, 120], [438, 160], [461, 197], [482, 143],
  [503, 178], [422, 218], [382, 220], [459, 112], [493, 225], [397, 111],
];

const moonPoints: Point[] = [
  [116, 214], [133, 186], [153, 162], [178, 143], [207, 129], [238, 120],
  [271, 117], [305, 120], [337, 129], [366, 143], [392, 162],
  [207, 221], [238, 229], [271, 232], [305, 229], [337, 221], [366, 207],
  [392, 188], [410, 165], [420, 139], [423, 111], [418, 84],
];

const circlePoints: Point[] = [
  [300, 81], [344, 91], [382, 119], [405, 159], [407, 204], [383, 243],
  [345, 268], [300, 277], [255, 267], [217, 242], [193, 203], [194, 158],
  [217, 119], [255, 91], [300, 135], [329, 142], [350, 164], [355, 193],
  [339, 218], [311, 231], [281, 228], [256, 210], [245, 181], [254, 153],
];

function DatasetIllustration({ shape }: { shape: Shape }) {
  const points = shape === "Gaussian blobs" ? blobPoints : shape === "Two moons" ? moonPoints : circlePoints;

  return (
    <figure className="dataset-art">
      <svg
        viewBox="0 0 600 360"
        role="img"
        aria-label={`Conceptual data-point illustration of ${shape}`}
      >
        <rect className="art-bg" width="600" height="360" />
        {shape === "Gaussian blobs" && (
          <g className="art-line-muted">
            <ellipse cx="184" cy="169" rx="112" ry="78" />
            <ellipse cx="437" cy="169" rx="102" ry="78" />
          </g>
        )}
        {shape === "Two moons" && (
          <g className="art-line-muted">
            <path d="M101 219c15-74 78-124 155-124s140 50 155 124" />
            <path d="M188 216c12 50 56 85 108 85s96-35 108-85" />
          </g>
        )}
        {shape === "Concentric circles" && (
          <g className="art-line-muted">
            <circle cx="300" cy="180" r="115" />
            <circle cx="300" cy="180" r="49" />
          </g>
        )}
        <g aria-hidden="true">
          {points.map(([x, y], index) => (
            <circle
              className={shape === "Two moons" && index >= 11 ? "dataset-point dataset-point-secondary" : "dataset-point"}
              cx={x}
              cy={y}
              key={`${x}-${y}`}
              r="5"
            />
          ))}
        </g>
      </svg>
      <figcaption>
        Conceptual illustration only — it shows dataset shapes, not algorithm output or benchmark results.
      </figcaption>
    </figure>
  );
}

export default function MstShapeExplorer() {
  const [selectedShape, setSelectedShape] = useState<Shape>(shapes[0]);

  return (
    <div className="dataset-explorer">
      <div className="dataset-controls" role="group" aria-label="Choose a dataset shape">
        {shapes.map((shape) => (
          <button
            className="dataset-control"
            type="button"
            key={shape}
            aria-pressed={shape === selectedShape}
            aria-controls="dataset-shape-illustration"
            onClick={() => setSelectedShape(shape)}
          >
            {shape}
          </button>
        ))}
      </div>
      <div id="dataset-shape-illustration" aria-live="polite">
        <DatasetIllustration shape={selectedShape} />
      </div>
    </div>
  );
}
