import { notFound } from "next/navigation";
import { getTopic } from "@/lib/content";
import TopicPage from "@/components/topic/TopicPage";

export function generateStaticParams() {
  return [];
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
