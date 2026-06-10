import { LineStatus } from '@/types';
import { LINE_COLORS, LINE_MODES } from './lineConfig';

const TFL_BASE = 'https://api.tfl.gov.uk';

function mapTflLine(line: Record<string, unknown>): LineStatus {
  const id = line.id as string;
  const mode = LINE_MODES[id] ?? (line.modeName as string === 'tube' ? 'tube' : line.modeName as string === 'overground' ? 'overground' : 'national-rail');
  const lineStatuses = (line.lineStatuses as Record<string, unknown>[]) ?? [];

  return {
    id,
    name: line.name as string,
    mode: mode as LineStatus['mode'],
    lineColor: LINE_COLORS[id] ?? '#6C47FF',
    statuses: lineStatuses.map((s: Record<string, unknown>) => ({
      statusSeverity: s.statusSeverity as number,
      statusSeverityDescription: s.statusSeverityDescription as string,
      reason: s.reason as string | undefined,
    })),
  };
}

export async function fetchTubeStatus(): Promise<LineStatus[]> {
  const res = await fetch(`${TFL_BASE}/Line/Mode/tube/Status`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error('Failed to fetch tube status');
  const data = await res.json();
  return data.map(mapTflLine);
}

export async function fetchOvergroundStatus(): Promise<LineStatus[]> {
  const res = await fetch(`${TFL_BASE}/Line/Mode/overground/Status`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error('Failed to fetch overground status');
  const data = await res.json();
  return data.map(mapTflLine);
}

export async function fetchNationalRailStatus(): Promise<LineStatus[]> {
  const res = await fetch(`${TFL_BASE}/Line/Mode/national-rail/Status`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error('Failed to fetch national rail status');
  const data = await res.json();
  return data.map(mapTflLine);
}

export async function fetchLineStatus(lineId: string): Promise<LineStatus[]> {
  const res = await fetch(`${TFL_BASE}/Line/${lineId}/Status`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Failed to fetch status for ${lineId}`);
  const data = await res.json();
  return data.map(mapTflLine);
}

export async function fetchElizabethLineStatus(): Promise<LineStatus[]> {
  const res = await fetch(`${TFL_BASE}/Line/elizabeth/Status`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error('Failed to fetch Elizabeth line status');
  const data = await res.json();
  return data.map(mapTflLine);
}
