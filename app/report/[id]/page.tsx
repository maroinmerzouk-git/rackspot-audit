import { AuditProgress } from './progress';
import { AuditTeaser } from './teaser';
import { AuditFullReport } from './full-report';

type Params = Promise<{ id: string }>;
type SearchParams = Promise<{ state?: string; unlocked?: string }>;

export default async function ReportPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { id } = await params;
  const { state, unlocked } = await searchParams;

  if (state === 'running') {
    return <AuditProgress auditId={id} />;
  }
  if (unlocked === 'true') {
    return <AuditFullReport auditId={id} />;
  }
  return <AuditTeaser auditId={id} />;
}
