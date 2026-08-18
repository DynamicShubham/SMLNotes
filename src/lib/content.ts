import { unit1 } from "@/data/unit1";
import { unit2 } from "@/data/unit2";
import type { UnitContent, TopicContent } from "@/data/unit1";

export const allUnits: UnitContent[] = [unit1, unit2];

export function getUnit(unitId: number): UnitContent | undefined {
  return allUnits.find((u) => u.number === unitId);
}

export interface TopicNavigation {
  unitId: number;
  topicId: string;
  title: string;
}

export function getTopic(
  unitId: number,
  topicId: string
): {
  unit: UnitContent;
  topic: TopicContent;
  prevTopic: TopicNavigation | null;
  nextTopic: TopicNavigation | null;
} | null {
  const unitIndex = allUnits.findIndex((u) => u.number === unitId);
  if (unitIndex === -1) return null;

  const unit = allUnits[unitIndex];
  const topicIndex = unit.topics.findIndex((t) => t.id === topicId);
  if (topicIndex === -1) return null;

  const topic = unit.topics[topicIndex];

  let prevTopic: TopicNavigation | null = null;
  if (topicIndex > 0) {
    const prev = unit.topics[topicIndex - 1];
    prevTopic = { unitId: unit.number, topicId: prev.id, title: prev.title };
  } else if (unitIndex > 0) {
    const prevUnit = allUnits[unitIndex - 1];
    const lastTopic = prevUnit.topics[prevUnit.topics.length - 1];
    if (lastTopic) {
      prevTopic = {
        unitId: prevUnit.number,
        topicId: lastTopic.id,
        title: lastTopic.title,
      };
    }
  }

  let nextTopic: TopicNavigation | null = null;
  if (topicIndex < unit.topics.length - 1) {
    const next = unit.topics[topicIndex + 1];
    nextTopic = { unitId: unit.number, topicId: next.id, title: next.title };
  } else if (unitIndex < allUnits.length - 1) {
    const nextUnit = allUnits[unitIndex + 1];
    const firstTopic = nextUnit.topics[0];
    if (firstTopic) {
      nextTopic = {
        unitId: nextUnit.number,
        topicId: firstTopic.id,
        title: firstTopic.title,
      };
    }
  }

  return { unit, topic, prevTopic, nextTopic };
}

export function getAllTopicIds(): string[] {
  const ids: string[] = [];
  for (const unit of allUnits) {
    for (const topic of unit.topics) {
      ids.push(topic.id);
    }
  }
  return ids;
}
