export interface LineStatus {
  id: string;
  name: string;
  mode: 'tube' | 'overground' | 'national-rail' | 'elizabeth-line';
  lineColor: string;
  statuses: {
    statusSeverity: number;
    statusSeverityDescription: string;
    reason?: string;
  }[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  lines?: LineStatus[];
  queryType?: string;
  timestamp: Date;
  isLoading?: boolean;
}

export interface ChatResponse {
  message: string;
  lines: LineStatus[];
  queryType: string;
}
