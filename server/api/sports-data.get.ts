export default defineEventHandler(() => {
  return [
    { id: 1, homeTeam: 'Kompong cham', awayTeam: 'pursat', category: 'Casino', odds: '1.85', source: 'API', isLive: true },
    { id: 2, homeTeam: 'Beoung ket', awayTeam: 'phnom penh crwon', category: 'E-Sports', odds: '2.10', source: 'HTML_Parser', isLive: true },
    { id: 3, homeTeam: 'Visa kha', awayTeam: 'beoung ket', category: 'Casino', odds: '2.10', source: 'API', isLive: true },
    { id: 4, homeTeam: 'svay Reang', awayTeam: 'Visa kha', category: 'E-Sports', odds: '1.85', source: 'HTML_Parser', isLive: true },
    { id: 5, homeTeam: 'phnom penh crown', awayTeam: 'svay reang', category: 'Casino', odds: '2.10', source: 'API', isLive: true },
    { id: 6, homeTeam: 'pursat', awayTeam: 'Kompong cham', category: 'Esport', odds: '85', source: 'HTML_Parser', isLive: true }
  ]
})