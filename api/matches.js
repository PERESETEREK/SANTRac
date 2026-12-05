export default async function handler(req, res) {
  const apiKey = process.env.FOOTBALL_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API anahtarı sunucuda tanımlı değil.' });
  }

  try {
    const now = new Date();
    if (req.query.day === 'yesterday') now.setDate(now.getDate() - 1);
    if (req.query.day === 'tomorrow') now.setDate(now.getDate() + 1);

    const dateParam = req.query.date || now.toISOString().split('T')[0];

    const response = await fetch(`https://v3.football.api-sports.io/fixtures?date=${dateParam}`, {
      headers: {
        'x-apisports-key': apiKey
      }
    });

    const data = await response.json();

    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=30');
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Canlı maç verisi çekilemedi.' });
  }
}
