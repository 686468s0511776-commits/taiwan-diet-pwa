module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Vercel 尚未設定 GEMINI_API_KEY 環境變數（設定後請按 Redeploy）' });
  }

  const primary = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  const models = [primary, 'gemini-3.8-flash-lite', 'gemini-2.5-flash-lite'];
  let lastStatus = 500;
  let lastData = { error: 'Upstream Gemini request failed' };

  for (const model of models) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const upstream = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req.body)
      });
      const data = await upstream.json().catch(() => ({}));
      if (upstream.ok && data?.candidates?.[0]?.content?.parts?.[0]?.text) {
        return res.status(200).json(data);
      }
      lastStatus = upstream.status;
      lastData = data;
      // Only fallback on 503/429/404/overloaded
      if (![404, 429, 500, 503].includes(upstream.status)) break;
    } catch (err) {
      lastData = { error: err.message || 'Upstream Gemini request failed' };
    }
  }

  return res.status(lastStatus).json(lastData);
};
