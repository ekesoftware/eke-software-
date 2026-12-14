const PROVIDERS = {
  groq: {
    url: 'https://api.groq.com/openai/v1/chat/completions',
    defaultModel: 'llama-3.3-70b-versatile'
  },
  nvidia: {
    url: 'https://integrate.api.nvidia.com/v1/chat/completions',
    defaultModel: 'meta/llama-3.3-70b-instruct'
  }
};

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Yalnızca POST isteği desteklenir.' });

  try {
    const { provider, apiKey, model, messages, temperature = 0.7 } = req.body || {};
    if (!['groq', 'nvidia'].includes(provider)) return res.status(400).json({ error: 'Geçersiz sağlayıcı.' });
    if (typeof apiKey !== 'string' || apiKey.trim().length < 8) return res.status(400).json({ error: 'Ayarlar bölümünden geçerli API anahtarını gir.' });
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 40) return res.status(400).json({ error: 'Mesaj geçmişi geçersiz.' });

    const config = PROVIDERS[provider];
    const safeMessages = messages.slice(-30).map(m => ({
      role: ['system', 'user', 'assistant'].includes(m.role) ? m.role : 'user',
      content: String(m.content ?? '').slice(0, 20000)
    }));

    const upstream = await fetch(config.url, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey.trim()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: String(model || config.defaultModel).slice(0, 160),
        messages: safeMessages,
        temperature: Math.max(0, Math.min(1.5, Number(temperature) || 0.7)),
        stream: false
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = data?.error?.message || data?.message || `Sağlayıcı isteği başarısız oldu (${upstream.status}).`;
      return res.status(upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502).json({ error: String(message).slice(0, 500) });
    }
    const answer = data?.choices?.[0]?.message?.content;
    if (!answer) return res.status(502).json({ error: 'Sağlayıcı boş yanıt döndürdü.' });
    return res.status(200).json({ answer, model: data.model || model || config.defaultModel, provider });
  } catch {
    return res.status(500).json({ error: 'Sunucu isteği tamamlayamadı. Biraz sonra tekrar dene.' });
  }
}
