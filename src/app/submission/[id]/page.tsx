import { notFound } from "next/navigation";
import { fetchSubmission } from "@/lib/api";
import { SubmissionClient } from "./submission-client";

export default async function SubmissionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let submission;
  try {
    submission = await fetchSubmission(id);
  } catch {
    notFound();
  }

  return <SubmissionClient submission={submission} />;
}
