export interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  league: string;
  odds: number;
  isLive: boolean;
  source: 'API' | 'HTML_Parser';
}

