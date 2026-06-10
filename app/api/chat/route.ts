import { NextRequest, NextResponse } from 'next/server';
import { parseMessage } from '@/lib/messageParser';
import {
  fetchTubeStatus,
  fetchOvergroundStatus,
  fetchNationalRailStatus,
  fetchLineStatus,
  fetchElizabethLineStatus,
} from '@/lib/tfl';
import { LineStatus } from '@/types';

function countDisruptions(lines: LineStatus[]): number {
  return lines.filter(l => l.statuses.some(s => s.statusSeverity !== 10)).length;
}

function buildMessage(lines: LineStatus[], label: string): string {
  if (lines.length === 0) return `No data found for ${label}.`;

  const disruptions = countDisruptions(lines);
  if (disruptions === 0) {
    return `Great news! All ${lines.length} ${label} line${lines.length !== 1 ? 's are' : ' is'} running with good service. 🟢`;
  }
  return `I found ${disruptions} disruption${disruptions !== 1 ? 's' : ''} affecting ${label} services. Here's the full picture:`;
}

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Invalid message' }, { status: 400 });
    }

    const parsed = parseMessage(message);

    switch (parsed.type) {
      case 'greeting': {
        return NextResponse.json({
          message: `👋 Hello! I'm your TFL Status Assistant. I can help you check live service status for London's transport network.\n\nYou can ask me things like:\n• **"Show all tube lines"** — all Underground lines\n• **"Jubilee line status"** — a specific line\n• **"National Rail"** — mainline rail services\n• **"All services"** — everything at once\n\nWhat would you like to check?`,
          lines: [],
          queryType: 'greeting',
        });
      }

      case 'all': {
        const [tube, overground, nationalRail, elizabeth] = await Promise.all([
          fetchTubeStatus(),
          fetchOvergroundStatus(),
          fetchNationalRailStatus(),
          fetchElizabethLineStatus(),
        ]);
        const lines = [...tube, ...elizabeth, ...overground, ...nationalRail];
        const disruptions = countDisruptions(lines);
        const msg =
          disruptions === 0
            ? `Great news! All ${lines.length} services across the TFL network are running with good service. 🟢`
            : `I found ${disruptions} disruption${disruptions !== 1 ? 's' : ''} across the TFL network. Here's the full picture:`;
        return NextResponse.json({ message: msg, lines, queryType: 'all' });
      }

      case 'tube': {
        const lines = await fetchTubeStatus();
        return NextResponse.json({
          message: buildMessage(lines, 'Tube'),
          lines,
          queryType: 'tube',
        });
      }

      case 'overground': {
        const lines = await fetchOvergroundStatus();
        return NextResponse.json({
          message: buildMessage(lines, 'Overground'),
          lines,
          queryType: 'overground',
        });
      }

      case 'national-rail': {
        const lines = await fetchNationalRailStatus();
        return NextResponse.json({
          message: buildMessage(lines, 'National Rail'),
          lines,
          queryType: 'national-rail',
        });
      }

      case 'elizabeth': {
        const lines = await fetchElizabethLineStatus();
        return NextResponse.json({
          message: buildMessage(lines, 'Elizabeth'),
          lines,
          queryType: 'elizabeth',
        });
      }

      case 'specific-line': {
        const lineId = parsed.lineId!;
        const lines = await fetchLineStatus(lineId);
        const line = lines[0];
        if (!line) {
          return NextResponse.json({
            message: `I couldn't find any data for "${lineId}". Please try again.`,
            lines: [],
            queryType: 'specific-line',
          });
        }
        const status = line.statuses[0];
        const isGood = status?.statusSeverity === 10;
        const msg = isGood
          ? `✅ The **${line.name}** is running normally with good service.`
          : `⚠️ The **${line.name}** has a reported disruption: **${status?.statusSeverityDescription}**${status?.reason ? `\n\n${status.reason}` : ''}`;
        return NextResponse.json({ message: msg, lines, queryType: 'specific-line' });
      }

      default: {
        return NextResponse.json({
          message: `I'm not sure what you're looking for. Try asking about:\n\n• **"tube"** or **"underground"** — all tube lines\n• **"overground"** — London Overground\n• **"national rail"** — mainline rail services\n• **"Elizabeth line"** — Crossrail\n• A specific line name like **"jubilee"**, **"victoria"**, **"thameslink"**\n• **"all services"** — everything at once`,
          lines: [],
          queryType: 'unknown',
        });
      }
    }
  } catch (err) {
    console.error('Chat API error:', err);
    return NextResponse.json(
      {
        message: '⚠️ The TFL API is currently unavailable. Please try again in a moment.',
        lines: [],
        queryType: 'error',
      },
      { status: 200 }
    );
  }
}
