"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  createDemoDataset,
  runKMeans,
  runMstClustering,
  type DatasetFamily,
} from "@/lib/clustering-demo";

const families: { id: DatasetFamily; label: string; clusters: number }[] = [
  { id: "blobs", label: "Blobs", clusters: 3 },
  { id: "moons", label: "Moons", clusters: 2 },
  { id: "circles", label: "Rings", clusters: 2 },
];

const clusterColors = ["#d46a4c", "#438b79", "#6d7dc0", "#c09535"];
const chartWidth = 520;
const chartHeight = 300;
const chartPadding = 24;

function formatAri(score: number) {
  return (Math.abs(score) < 0.005 ? 0 : score).toFixed(2);
}

export default function CraftExperiment() {
  const [family, setFamily] = useState<DatasetFamily>("moons");
  const [algorithm, setAlgorithm] = useState<"mst" | "kmeans">("mst");

  const { dataset, mst, kmeans } = useMemo(() => {
    const data = createDemoDataset(family, 0, 0, 42);
    const clusters = families.find((option) => option.id === family)?.clusters ?? 2;

    return {
      dataset: data,
      mst: runMstClustering(data.points, clusters),
      kmeans: runKMeans(data.points, clusters, 42),
    };
  }, [family]);

  const result = algorithm === "mst" ? mst : kmeans;
  const xValues = dataset.points.map((point) => point.x);
  const yValues = dataset.points.map((point) => point.y);
  const minX = Math.min(...xValues);
  const maxX = Math.max(...xValues);
  const minY = Math.min(...yValues);
  const maxY = Math.max(...yValues);
  const xRange = maxX - minX || 1;
  const yRange = maxY - minY || 1;
  const project = (point: { x: number; y: number }) => ({
    x: Number((chartPadding + ((point.x - minX) / xRange) * (chartWidth - chartPadding * 2)).toFixed(3)),
    y: Number((chartHeight - chartPadding - ((point.y - minY) / yRange) * (chartHeight - chartPadding * 2)).toFixed(3)),
  });
  const selectedFamily = families.find((option) => option.id === family);

  return (
    <section className="home-section section-rule craft-section" aria-labelledby="craft-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">02 / Try the idea</p>
          <h2 id="craft-heading" className="editorial-title">A result you can explore.</h2>
        </div>
      </div>

      <div className="craft-showcase">
        <div className="craft-demo">
          <div className="craft-demo-topline">
            <span>LIVE EXPERIMENT / SEE THE METHOD</span>
            <span>{dataset.points.length} seeded points</span>
          </div>

          <div className="craft-demo-controls">
            <div className="craft-control-group" role="group" aria-label="Choose point shape">
              <span>Shape</span>
              <div>
                {families.map((option) => (
                  <button
                    className="craft-demo-button"
                    type="button"
                    key={option.id}
                    aria-pressed={family === option.id}
                    onClick={() => setFamily(option.id)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="craft-control-group" role="group" aria-label="Choose clustering method">
              <span>Method</span>
              <div>
                <button
                  className="craft-demo-button"
                  type="button"
                  aria-pressed={algorithm === "mst"}
                  onClick={() => setAlgorithm("mst")}
                >
                  MST
                </button>
                <button
                  className="craft-demo-button"
                  type="button"
                  aria-pressed={algorithm === "kmeans"}
                  onClick={() => setAlgorithm("kmeans")}
                >
                  K-Means++
                </button>
              </div>
            </div>
          </div>

          <figure className="dataset-art craft-plot">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              role="img"
              aria-label={`${algorithm === "mst" ? "MST edge cut" : "K-Means++"} clustering result for ${selectedFamily?.label}`}
            >
              <rect className="art-bg" width={chartWidth} height={chartHeight} />
              <g className="dataset-grid" aria-hidden="true">
                {[1, 2, 3, 4].map((step) => {
                  const x = (chartWidth / 5) * step;
                  const y = (chartHeight / 5) * step;
                  return (
                    <g key={step}>
                      <line x1={x} y1={0} x2={x} y2={chartHeight} />
                      <line x1={0} y1={y} x2={chartWidth} y2={y} />
                    </g>
                  );
                })}
              </g>
              {algorithm === "mst" && (
                <g aria-hidden="true">
                  {result.treeEdges.map((edge, index) => {
                    const source = project(dataset.points[edge.source]);
                    const target = project(dataset.points[edge.target]);
                    return (
                      <line
                        className={edge.cut ? "dataset-tree-edge dataset-tree-cut" : "dataset-tree-edge"}
                        key={index}
                        x1={source.x}
                        y1={source.y}
                        x2={target.x}
                        y2={target.y}
                      />
                    );
                  })}
                </g>
              )}
              {dataset.points.map((point, index) => {
                const position = project(point);
                return (
                  <circle
                    className={point.outlier ? "dataset-point dataset-point-outlier" : "dataset-point"}
                    cx={position.x}
                    cy={position.y}
                    fill={clusterColors[result.labels[index] % clusterColors.length]}
                    key={`${point.x}-${point.y}-${index}`}
                    r="3.6"
                  />
                );
              })}
              {algorithm === "kmeans" && (
                <g className="dataset-centers" aria-hidden="true">
                  {result.centers.map((center, index) => {
                    const position = project(center);
                    return (
                      <g key={index} transform={`translate(${position.x} ${position.y})`}>
                        <circle r="8" />
                        <path d="M-5 0h10M0-5v10" />
                      </g>
                    );
                  })}
                </g>
              )}
            </svg>
          </figure>

          <div className="craft-demo-result" aria-live="polite">
            <span>
              {selectedFamily?.label} / {algorithm === "mst" ? "MST edge cut" : "K-Means++"}
            </span>
            <span>Inlier ARI <strong>{formatAri(result.inlierAri)}</strong></span>
          </div>
          <p className="craft-demo-note">Synthetic, seeded data for illustration—not a performance benchmark.</p>
        </div>

        <aside className="craft-story">
          <p className="eyebrow">A small piece of the MST project</p>
          <h3>Geometry changes the answer.</h3>
          <p>
            Switch the shape or method. The chart and score update from the same generated points,
            so you can see why a clustering choice depends on the data.
          </p>
          <Link href="/projects/mst-vs-kmeans" className="text-link">
            Explore the full experiment <span aria-hidden="true">↗</span>
          </Link>
        </aside>
      </div>
    </section>
  );
}
