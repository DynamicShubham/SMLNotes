export type TopicStatus = "not-started" | "in-progress" | "completed";

interface ProgressData {
  topics: Record<string, TopicStatus>;
  lastVisited: string | null;
}

const STORAGE_KEY = "ml-notes-progress";

function getStorageData(): ProgressData {
  try {
    if (typeof window === "undefined") {
      return { topics: {}, lastVisited: null };
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { topics: {}, lastVisited: null };
    }
    return JSON.parse(raw) as ProgressData;
  } catch {
    return { topics: {}, lastVisited: null };
  }
}

function setStorageData(data: ProgressData): void {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // localStorage unavailable or full — silently fail
  }
}

export function getTopicStatus(topicId: string): TopicStatus {
  const data = getStorageData();
  return data.topics[topicId] ?? "not-started";
}

export function setTopicStatus(topicId: string, status: TopicStatus): void {
  const data = getStorageData();
  data.topics[topicId] = status;
  setStorageData(data);
}

export function getAllProgress(): ProgressData {
  return getStorageData();
}

export function getUnitProgress(
  unitId: number,
  topicIds: string[]
): { completed: number; total: number; percentage: number } {
  const data = getStorageData();
  const total = topicIds.length;
  const completed = topicIds.filter((id) => {
    return data.topics[id] === "completed";
  }).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percentage };
}

export function getOverallProgress(
  allTopicIds: string[]
): { completed: number; total: number; percentage: number } {
  const data = getStorageData();
  const total = allTopicIds.length;
  const completed = allTopicIds.filter((id) => {
    return data.topics[id] === "completed";
  }).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percentage };
}

export function setLastVisited(topicId: string): void {
  const data = getStorageData();
  data.lastVisited = topicId;
  setStorageData(data);
}

export function getLastVisited(): string | null {
  const data = getStorageData();
  return data.lastVisited;
}
