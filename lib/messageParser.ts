import { LINE_NAME_ALIASES } from './lineConfig';

export type QueryType =
  | 'all'
  | 'tube'
  | 'overground'
  | 'national-rail'
  | 'elizabeth'
  | 'specific-line'
  | 'greeting'
  | 'unknown';

export interface ParsedQuery {
  type: QueryType;
  lineId?: string;
}

const TUBE_LINE_IDS = [
  'bakerloo', 'central', 'circle', 'district', 'hammersmith-city',
  'jubilee', 'metropolitan', 'northern', 'piccadilly', 'victoria', 'waterloo-city',
];

const NATIONAL_RAIL_IDS = [
  'southeastern', 'thameslink', 'great-northern', 'southern',
  'south-western-railway', 'c2c', 'chiltern-railways',
  'great-western-railway', 'greater-anglia', 'west-midlands-trains',
];

export function parseMessage(message: string): ParsedQuery {
  const lower = message.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|howdy|sup|what's up|whats up)[\s!?.]*$/.test(lower)) {
    return { type: 'greeting' };
  }

  // All lines
  if (
    lower.includes('all lines') ||
    lower.includes('all services') ||
    lower.includes('all transport') ||
    lower.includes('tfl status') ||
    lower.includes('full status') ||
    lower.includes('everything') ||
    lower.includes('all tfl') ||
    lower === 'status' ||
    lower === 'all'
  ) {
    return { type: 'all' };
  }

  // Elizabeth line (check before tube check)
  if (
    lower.includes('elizabeth') ||
    lower.includes('crossrail') ||
    lower.includes('elizabeth line')
  ) {
    return { type: 'elizabeth' };
  }

  // National rail
  if (
    lower.includes('national rail') ||
    lower.includes('national-rail') ||
    lower.includes('national train') ||
    lower.includes('mainline') ||
    lower.includes('overground rail')
  ) {
    return { type: 'national-rail' };
  }

  // Overground
  if (
    lower.includes('overground') ||
    lower.includes('london overground')
  ) {
    return { type: 'overground' };
  }

  // Tube
  if (
    lower.includes('tube') ||
    lower.includes('underground') ||
    lower.includes('metro') ||
    lower.includes('subway') ||
    lower.includes('all tube') ||
    lower.includes('tube lines')
  ) {
    return { type: 'tube' };
  }

  // Check aliases first
  for (const [alias, lineId] of Object.entries(LINE_NAME_ALIASES)) {
    if (lower.includes(alias)) {
      return { type: 'specific-line', lineId };
    }
  }

  // Check tube line IDs
  for (const lineId of TUBE_LINE_IDS) {
    if (lower.includes(lineId)) {
      return { type: 'specific-line', lineId };
    }
  }

  // Check national rail IDs
  for (const lineId of NATIONAL_RAIL_IDS) {
    if (lower.includes(lineId.replace(/-/g, ' ')) || lower.includes(lineId)) {
      return { type: 'specific-line', lineId };
    }
  }

  // Check for line name keywords without "line" suffix
  const tubeKeywords: Record<string, string> = {
    bakerloo: 'bakerloo',
    central: 'central',
    circle: 'circle',
    district: 'district',
    jubilee: 'jubilee',
    metropolitan: 'metropolitan',
    northern: 'northern',
    piccadilly: 'piccadilly',
    victoria: 'victoria',
    southeastern: 'southeastern',
    thameslink: 'thameslink',
    southern: 'southern',
    c2c: 'c2c',
    chiltern: 'chiltern-railways',
    anglia: 'greater-anglia',
  };

  for (const [keyword, lineId] of Object.entries(tubeKeywords)) {
    if (lower.includes(keyword)) {
      return { type: 'specific-line', lineId };
    }
  }

  return { type: 'unknown' };
}
