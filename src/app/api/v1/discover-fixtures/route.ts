import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const oddsApiKey = typeof body?.oddsApiKey === 'string' ? body.oddsApiKey.trim() : '';
    const apiFootballKey = typeof body?.apiFootballKey === 'string' ? body.apiFootballKey.trim() : '';

    if (!oddsApiKey || !apiFootballKey) {
      return NextResponse.json(
        { error: 'Both oddsApiKey and apiFootballKey are required.' },
        { status: 400 }
      );
    }

    const oddsUrl = `https://api.the-odds-api.com/v4/sports/soccer_epl/odds?apiKey=${encodeURIComponent(oddsApiKey)}&regions=eu&markets=h2h&oddsFormat=decimal`;
    const sportsUrlLive = 'https://v3.football.api-sports.io/fixtures?league=39&season=2026&live=all';

    const [oddsData, sportsData] = await Promise.all([
      fetch(oddsUrl)
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null),
      fetch(sportsUrlLive, { headers: { 'x-apisports-key': apiFootballKey } })
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null),
    ]);

    return NextResponse.json({ oddsData, sportsData }, { status: 200 });
  } catch {
    return NextResponse.json({ oddsData: null, sportsData: null }, { status: 200 });
  }
}
