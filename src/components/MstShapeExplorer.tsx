"use client";

import { useMemo, useState } from "react";
import {
  createDemoDataset,
  runKMeans,
  runMstClustering,
  type ClusteringResult,
  type DatasetFamily,
  type DemoDataset,
} from "@/lib/clustering-demo";

const families: { id: DatasetFamily; name: string }[] = [
  { id: "blobs", name: "Gaussian blobs" },
  { id: "moons", name: "Two moons" },
  { id: "circles", name: "Concentric circles" },
];

const clusterColors = ["#d46a4c", "#438b79", "#6d7dc0", "#c09535"];
const chartWidth = 600;
const chartHeight = 360;
const chartPadding = 28;

function formatAri(score: number) {
  return (Math.abs(score) < 0.005 ? 0 : score).toFixed(2);
}

function DatasetChart({
  algorithm,
  dataset,
  result,
}: {
  algorithm: "mst" | "kmeans";
  dataset: DemoDataset;
  result: ClusteringResult;
}) {
  const xValues = dataset.points.map((point) => point.x);
  const yValues = dataset.points.map((point) => point.y);
  const minX = Math.min(...xValues);
  const maxX = Math.max(...xValues);
  const minY = Math.min(...yValues);
  const maxY = Math.max(...yValues);
  const xRange = maxX - minX || 1;
  const yRange = maxY - minY || 1;
  const project = (point: { x: number; y: number }) => ({
    x: chartPadding + ((point.x - minX) / xRange) * (chartWidth - chartPadding * 2),
    y: chartHeight - chartPadding - ((point.y - minY) / yRange) * (chartHeight - chartPadding * 2),
  });
  const heading = algorithm === "mst" ? "MST edge cut" : "K-Means++";

  return (
    <article className="dataset-result">
      <header className="dataset-result-heading">
        <h3>{heading}</h3>
        <span>{result.clusters} clusters</span>
      </header>
      <figure className="dataset-art">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          role="img"
          aria-label={`${heading} predicted clusters for ${dataset.points.length} generated points`}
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
                r="4.25"
              />
            );
          })}
          {algorithm === "kmeans" && (
            <g className="dataset-centers" aria-hidden="true">
              {result.centers.map((center, index) => {
                const position = project(center);
                return (
                  <g key={index} transform={`translate(${position.x} ${position.y})`}>
                    <circle r="9" />
                    <path d="M-5 0h10M0-5v10" />
                  </g>
                );
              })}
            </g>
          )}
        </svg>
        <figcaption>
          {algorithm === "mst"
            ? "Colors show predicted clusters; dashed lines are the longest tree edges removed."
            : "Colors show predicted clusters; crosses mark the fitted centroids."}
          {" "}Gold rings identify injected outliers.
        </figcaption>
      </figure>
      <dl className="dataset-scores">
        <div>
          <dt>Inlier ARI</dt>
          <dd>{formatAri(result.inlierAri)}</dd>
        </div>
        <div>
          <dt>Full ARI</dt>
          <dd>{formatAri(result.fullAri)}</dd>
        </div>
      </dl>
    </article>
  );
}

export default function MstShapeExplorer() {
  const [family, setFamily] = useState<DatasetFamily>("blobs");
  const [clusterCount, setClusterCount] = useState(3);
  const [noiseSigma, setNoiseSigma] = useState(0.15);
  const [outlierPercent, setOutlierPercent] = useState(5);
  const [seed, setSeed] = useState(42);

  const dataset = useMemo(
    () => createDemoDataset(family, noiseSigma, outlierPercent / 100, seed),
    [family, noiseSigma, outlierPercent, seed]
  );
  const mstResult = useMemo(
    () => runMstClustering(dataset.points, clusterCount),
    [dataset.points, clusterCount]
  );
  const kmeansResult = useMemo(
    () => runKMeans(dataset.points, clusterCount, seed),
    [dataset.points, clusterCount, seed]
  );

  function chooseFamily(nextFamily: DatasetFamily) {
    setFamily(nextFamily);
    setClusterCount(nextFamily === "blobs" ? 3 : 2);
  }

  return (
    <div className="dataset-explorer">
      <div className="dataset-lab-toolbar">
        <div className="dataset-family-control">
          <p className="dataset-control-label">Dataset shape</p>
          <div className="dataset-controls" role="group" aria-label="Choose a dataset shape">
            {families.map(({ id, name }) => (
              <button
                className="dataset-control"
                type="button"
                key={id}
                aria-pressed={id === family}
                onClick={() => chooseFamily(id)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <button
          className="button-secondary dataset-resample"
          type="button"
          onClick={() => setSeed((currentSeed) => currentSeed + 1)}
        >
          Resample points <span aria-hidden="true">↻</span>
        </button>
      </div>

      <div className="dataset-parameters">
        <label className="dataset-range-control">
          <span>
            Gaussian noise <output>{noiseSigma.toFixed(2)} σ</output>
          </span>
          <input
            type="range"
            min="0"
            max="0.8"
            step="0.05"
            value={noiseSigma}
            onChange={(event) => setNoiseSigma(Number(event.currentTarget.value))}
          />
        </label>
        <label className="dataset-range-control">
          <span>
            Outlier rate <output>{outlierPercent}%</output>
          </span>
          <input
            type="range"
            min="0"
            max="20"
            step="1"
            value={outlierPercent}
            onChange={(event) => setOutlierPercent(Number(event.currentTarget.value))}
          />
        </label>
        <label className="dataset-k-control">
          Clusters (k)
          <select
            value={clusterCount}
            onChange={(event) => setClusterCount(Number(event.currentTarget.value))}
          >
            {[2, 3, 4].map((count) => (
              <option key={count} value={count}>{count}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="dataset-run-summary" aria-live="polite">
        <span>
          {dataset.inlierCount} inliers · {dataset.outlierCount} injected outliers · seed {seed}
        </span>
        <span>
          Same points · Inlier ARI: MST {formatAri(mstResult.inlierAri)} / K-Means {formatAri(kmeansResult.inlierAri)}
        </span>
      </div>

      <div className="dataset-comparison">
        <DatasetChart algorithm="mst" dataset={dataset} result={mstResult} />
        <DatasetChart algorithm="kmeans" dataset={dataset} result={kmeansResult} />
      </div>

      <ul className="dataset-legend" aria-label="Chart legend">
        <li><i className="dataset-legend-clusters" aria-hidden="true" /> Predicted cluster colors</li>
        <li><i className="dataset-legend-outlier" aria-hidden="true" /> Injected outlier</li>
        <li><i className="dataset-legend-cut" aria-hidden="true" /> Cut MST edge</li>
        <li><i className="dataset-legend-center" aria-hidden="true" /> K-Means centroid</li>
      </ul>
    </div>
  );
}
