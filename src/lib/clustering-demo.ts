export type DatasetFamily = "blobs" | "moons" | "circles";

export type DemoPoint = {
  x: number;
  y: number;
  truth: number;
  outlier: boolean;
};

export type DemoTreeEdge = {
  source: number;
  target: number;
  cut: boolean;
};

export type ClusteringResult = {
  labels: number[];
  clusters: number;
  inlierAri: number;
  fullAri: number;
  treeEdges: DemoTreeEdge[];
  centers: { x: number; y: number }[];
};

export type DemoDataset = {
  points: DemoPoint[];
  inlierCount: number;
  outlierCount: number;
  trueClusters: number;
};

const INLIER_COUNT = 120;
const BLOBS_CLUSTER_COUNT = 3;
const BLOBS_CLUSTER_STD = 0.34;
const BLOBS_RADIUS = 2.4;

function createRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussian(random: () => number) {
  let first = 0;
  let second = 0;
  while (first === 0) first = random();
  while (second === 0) second = random();
  return Math.sqrt(-2 * Math.log(first)) * Math.cos(2 * Math.PI * second);
}

function createCleanSamples(family: DatasetFamily, seed: number) {
  const random = createRandom(seed);
  const coordinates: { x: number; y: number; truth: number }[] = [];

  if (family === "blobs") {
    const pointsPerCluster = INLIER_COUNT / BLOBS_CLUSTER_COUNT;
    for (let cluster = 0; cluster < BLOBS_CLUSTER_COUNT; cluster += 1) {
      const angle = (2 * Math.PI * cluster) / BLOBS_CLUSTER_COUNT;
      const centerX = BLOBS_RADIUS * Math.cos(angle);
      const centerY = BLOBS_RADIUS * Math.sin(angle);
      for (let index = 0; index < pointsPerCluster; index += 1) {
        coordinates.push({
          x: centerX + gaussian(random) * BLOBS_CLUSTER_STD,
          y: centerY + gaussian(random) * BLOBS_CLUSTER_STD,
          truth: cluster,
        });
      }
    }
    return coordinates;
  }

  const pointsPerRing = INLIER_COUNT / 2;
  for (let index = 0; index < pointsPerRing; index += 1) {
    if (family === "moons") {
      const outerTheta = random() * Math.PI;
      const innerTheta = random() * Math.PI;
      coordinates.push({
        x: Math.cos(outerTheta),
        y: Math.sin(outerTheta),
        truth: 0,
      });
      coordinates.push({
        x: 1 - Math.cos(innerTheta),
        y: 0.5 - Math.sin(innerTheta),
        truth: 1,
      });
    } else {
      const outerAngle = random() * Math.PI * 2;
      const innerAngle = random() * Math.PI * 2;
      coordinates.push({
        x: Math.cos(outerAngle),
        y: Math.sin(outerAngle),
        truth: 0,
      });
      coordinates.push({
        x: 0.45 * Math.cos(innerAngle),
        y: 0.45 * Math.sin(innerAngle),
        truth: 1,
      });
    }
  }
  return coordinates;
}

export function createDemoDataset(
  family: DatasetFamily,
  noiseSigma: number,
  outlierRate: number,
  seed: number
): DemoDataset {
  const cleanSamples = createCleanSamples(family, seed);
  const noiseRandom = createRandom(seed ^ 0x9e3779b9);
  const points: DemoPoint[] = cleanSamples.map(({ x, y, truth }) => ({
    x: x + gaussian(noiseRandom) * noiseSigma,
    y: y + gaussian(noiseRandom) * noiseSigma,
    truth,
    outlier: false,
  }));
  const outlierCount = Math.round(cleanSamples.length * outlierRate);

  if (outlierCount > 0) {
    const xValues = cleanSamples.map((point) => point.x);
    const yValues = cleanSamples.map((point) => point.y);
    const xPadding = Math.max((Math.max(...xValues) - Math.min(...xValues)) * 0.15, 0.5);
    const yPadding = Math.max((Math.max(...yValues) - Math.min(...yValues)) * 0.15, 0.5);
    const xMin = Math.min(...xValues) - xPadding;
    const xMax = Math.max(...xValues) + xPadding;
    const yMin = Math.min(...yValues) - yPadding;
    const yMax = Math.max(...yValues) + yPadding;
    const outlierRandom = createRandom(seed ^ 0x85ebca6b);

    for (let index = 0; index < outlierCount; index += 1) {
      points.push({
        x: xMin + outlierRandom() * (xMax - xMin),
        y: yMin + outlierRandom() * (yMax - yMin),
        truth: -1,
        outlier: true,
      });
    }
  }

  return {
    points,
    inlierCount: cleanSamples.length,
    outlierCount,
    trueClusters: family === "blobs" ? BLOBS_CLUSTER_COUNT : 2,
  };
}

function chooseTwo(value: number) {
  return (value * (value - 1)) / 2;
}

function adjustedRandIndex(trueLabels: number[], predictedLabels: number[]) {
  const trueCounts = new Map<number, number>();
  const predictedCounts = new Map<number, number>();
  const jointCounts = new Map<string, number>();

  for (let index = 0; index < trueLabels.length; index += 1) {
    const truth = trueLabels[index];
    const predicted = predictedLabels[index];
    const key = `${truth}:${predicted}`;
    trueCounts.set(truth, (trueCounts.get(truth) ?? 0) + 1);
    predictedCounts.set(predicted, (predictedCounts.get(predicted) ?? 0) + 1);
    jointCounts.set(key, (jointCounts.get(key) ?? 0) + 1);
  }

  const totalPairs = chooseTwo(trueLabels.length);
  if (totalPairs === 0) return 1;

  const jointIndex = [...jointCounts.values()].reduce((sum, count) => sum + chooseTwo(count), 0);
  const trueIndex = [...trueCounts.values()].reduce((sum, count) => sum + chooseTwo(count), 0);
  const predictedIndex = [...predictedCounts.values()].reduce((sum, count) => sum + chooseTwo(count), 0);
  const expectedIndex = (trueIndex * predictedIndex) / totalPairs;
  const maximumIndex = (trueIndex + predictedIndex) / 2;
  const denominator = maximumIndex - expectedIndex;

  return denominator === 0 ? 1 : (jointIndex - expectedIndex) / denominator;
}

function makeResult(
  points: DemoPoint[],
  labels: number[],
  treeEdges: DemoTreeEdge[] = [],
  centers: { x: number; y: number }[] = []
): ClusteringResult {
  const inlierTruth: number[] = [];
  const inlierPredicted: number[] = [];
  const allTruth = points.map((point) => point.truth);

  points.forEach((point, index) => {
    if (!point.outlier) {
      inlierTruth.push(point.truth);
      inlierPredicted.push(labels[index]);
    }
  });

  return {
    labels,
    clusters: new Set(labels).size,
    inlierAri: adjustedRandIndex(inlierTruth, inlierPredicted),
    fullAri: adjustedRandIndex(allTruth, labels),
    treeEdges,
    centers,
  };
}

function squaredDistance(
  first: { x: number; y: number },
  second: { x: number; y: number }
) {
  const x = first.x - second.x;
  const y = first.y - second.y;
  return x * x + y * y;
}

export function runKMeans(points: DemoPoint[], clusterCount: number, seed: number) {
  const random = createRandom(seed ^ 0xc2b2ae35);
  const centers: { x: number; y: number }[] = [];
  const firstIndex = Math.floor(random() * points.length);
  centers.push({ x: points[firstIndex].x, y: points[firstIndex].y });
  let minDistances = points.map((point) => squaredDistance(point, centers[0]));

  while (centers.length < clusterCount) {
    const totalDistance = minDistances.reduce((sum, distance) => sum + distance, 0);
    let selectedIndex = Math.floor(random() * points.length);

    if (totalDistance > 1e-12) {
      let threshold = random() * totalDistance;
      for (let index = 0; index < minDistances.length; index += 1) {
        threshold -= minDistances[index];
        if (threshold <= 0) {
          selectedIndex = index;
          break;
        }
      }
    }

    centers.push({ x: points[selectedIndex].x, y: points[selectedIndex].y });
    minDistances = minDistances.map((distance, index) =>
      Math.min(distance, squaredDistance(points[index], centers[centers.length - 1]))
    );
  }

  let labels = new Array<number>(points.length).fill(0);
  for (let iteration = 0; iteration < 100; iteration += 1) {
    const assignedDistances = new Array<number>(points.length);
    const newLabels = points.map((point, index) => {
      let nearest = 0;
      let nearestDistance = squaredDistance(point, centers[0]);
      for (let cluster = 1; cluster < centers.length; cluster += 1) {
        const distance = squaredDistance(point, centers[cluster]);
        if (distance < nearestDistance) {
          nearest = cluster;
          nearestDistance = distance;
        }
      }
      assignedDistances[index] = nearestDistance;
      return nearest;
    });

    const nextCenters = Array.from({ length: clusterCount }, () => ({ x: 0, y: 0 }));
    const sizes = new Array<number>(clusterCount).fill(0);
    points.forEach((point, index) => {
      const cluster = newLabels[index];
      nextCenters[cluster].x += point.x;
      nextCenters[cluster].y += point.y;
      sizes[cluster] += 1;
    });

    let forceContinue = false;
    const reseeded = new Set<number>();
    for (let cluster = 0; cluster < clusterCount; cluster += 1) {
      if (sizes[cluster] > 0) {
        nextCenters[cluster].x /= sizes[cluster];
        nextCenters[cluster].y /= sizes[cluster];
      } else {
        const candidates = points
          .map((_, index) => index)
          .sort((first, second) => assignedDistances[second] - assignedDistances[first]);
        const farthest = candidates.find((index) => !reseeded.has(index));
        if (farthest === undefined) {
          throw new Error("Unable to reseed an empty K-Means cluster.");
        }
        reseeded.add(farthest);
        nextCenters[cluster] = { x: points[farthest].x, y: points[farthest].y };
        forceContinue = true;
      }
    }

    const maximumShift = Math.max(
      ...centers.map((center, index) => Math.sqrt(squaredDistance(center, nextCenters[index])))
    );
    centers.splice(0, centers.length, ...nextCenters);
    labels = newLabels;
    if (!forceContinue && maximumShift < 1e-4) break;
  }

  labels = points.map((point) => {
    let nearest = 0;
    let nearestDistance = squaredDistance(point, centers[0]);
    for (let cluster = 1; cluster < centers.length; cluster += 1) {
      const distance = squaredDistance(point, centers[cluster]);
      if (distance < nearestDistance) {
        nearest = cluster;
        nearestDistance = distance;
      }
    }
    return nearest;
  });

  return makeResult(points, labels, [], centers);
}

type RawEdge = { source: number; target: number; weight: number; index: number };

export function runMstClustering(points: DemoPoint[], clusterCount: number) {
  const count = points.length;
  const minimumDistances = new Array<number>(count).fill(Number.POSITIVE_INFINITY);
  const parents = new Array<number>(count).fill(-1);
  const visited = new Array<boolean>(count).fill(false);
  const edges: RawEdge[] = [];
  minimumDistances[0] = 0;

  for (let step = 0; step < count; step += 1) {
    let current = -1;
    for (let index = 0; index < count; index += 1) {
      if (!visited[index] && (current === -1 || minimumDistances[index] < minimumDistances[current])) {
        current = index;
      }
    }

    if (current === -1) {
      throw new Error("The MST could not connect every data point.");
    }
    visited[current] = true;
    if (step > 0) {
      edges.push({
        source: parents[current],
        target: current,
        weight: Math.sqrt(minimumDistances[current]),
        index: edges.length,
      });
    }

    for (let neighbor = 0; neighbor < count; neighbor += 1) {
      if (visited[neighbor]) continue;
      const distance = squaredDistance(points[current], points[neighbor]);
      if (
        distance < minimumDistances[neighbor] ||
        (distance === minimumDistances[neighbor] && current < parents[neighbor])
      ) {
        minimumDistances[neighbor] = distance;
        parents[neighbor] = current;
      }
    }
  }

  const cutEdges = [...edges]
    .sort((first, second) => {
      const weightOrder = second.weight - first.weight;
      if (weightOrder !== 0) return weightOrder;
      const firstMin = Math.min(first.source, first.target);
      const secondMin = Math.min(second.source, second.target);
      if (firstMin !== secondMin) return firstMin - secondMin;
      const firstMax = Math.max(first.source, first.target);
      const secondMax = Math.max(second.source, second.target);
      return firstMax - secondMax || first.index - second.index;
    })
    .slice(0, clusterCount - 1);
  const cutIds = new Set(cutEdges.map((edge) => edge.index));
  const parent = Array.from({ length: count }, (_, index) => index);
  const rank = new Array<number>(count).fill(0);

  const find = (value: number): number => {
    if (parent[value] !== value) parent[value] = find(parent[value]);
    return parent[value];
  };

  const union = (first: number, second: number) => {
    let firstRoot = find(first);
    let secondRoot = find(second);
    if (firstRoot === secondRoot) return;
    if (rank[firstRoot] < rank[secondRoot]) {
      [firstRoot, secondRoot] = [secondRoot, firstRoot];
    }
    parent[secondRoot] = firstRoot;
    if (rank[firstRoot] === rank[secondRoot]) rank[firstRoot] += 1;
  };

  edges.forEach((edge) => {
    if (!cutIds.has(edge.index)) union(edge.source, edge.target);
  });

  const components = new Map<number, number[]>();
  points.forEach((_, index) => {
    const root = find(index);
    const members = components.get(root) ?? [];
    members.push(index);
    components.set(root, members);
  });
  const orderedRoots = [...components.entries()]
    .sort((first, second) => second[1].length - first[1].length || first[1][0] - second[1][0])
    .map(([root]) => root);
  const rootLabels = new Map(orderedRoots.map((root, index) => [root, index]));
  const labels = points.map((_, index) => {
    const label = rootLabels.get(find(index));
    if (label === undefined) {
      throw new Error("Unable to assign an MST component label.");
    }
    return label;
  });

  return makeResult(
    points,
    labels,
    edges.map((edge) => ({
      source: edge.source,
      target: edge.target,
      cut: cutIds.has(edge.index),
    }))
  );
}
