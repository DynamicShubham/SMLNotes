import { notFound } from "next/navigation";
import { getTopic, allUnits } from "@/lib/content";
import TopicPage from "@/components/topic/TopicPage";

export function generateStaticParams() {
  const params: { unitId: string; topicId: string }[] = [];
  for (const unit of allUnits) {
    for (const topic of unit.topics) {
      params.push({ unitId: String(unit.number), topicId: topic.id });
    }
  }
  return params;
}

export default async function TopicDetailPage({
  params,
}: {
  params: Promise<{ unitId: string; topicId: string }>;
}) {
  const { unitId, topicId } = await params;
  const result = getTopic(Number(unitId), topicId);

  if (!result) {
    notFound();
  }

  return (
    <TopicPage
      topic={result.topic}
      unitNumber={result.unit.number}
      prevTopic={result.prevTopic}
      nextTopic={result.nextTopic}
    />
  );
}
