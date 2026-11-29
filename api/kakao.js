// 카카오에서 받은 로그인 코드를 토큰으로 바꿔 줘요. 클라이언트 시크릿은 Vercel 환경 변수에만 있어요.
module.exports = async (req, res) => {
  const code = String(req.query.code || '');
  const redirect = String(req.query.redirect || '');
  const host = req.headers['x-forwarded-host'] || req.headers.host || '';
  if (!code || redirect !== 'https://' + host + '/') {
    res.status(400).json({ error: '잘못된 요청이에요' });
    return;
  }
  try {
    const r = await fetch('https://kauth.kakao.com/oauth/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: process.env.KAKAO_REST_API_KEY || '',
        client_secret: process.env.KAKAO_CLIENT_SECRET || '',
        redirect_uri: redirect,
        code
      })
    });
    const j = await r.json();
    if (!j.id_token) {
      res.status(400).json({ error: j.error_description || j.error || 'id_token이 없어요. 카카오 OpenID Connect가 켜져 있는지 확인해 주세요.' });
      return;
    }
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ id_token: j.id_token, access_token: j.access_token });
  } catch (e) {
    res.status(500).json({ error: '카카오 서버에 연결하지 못했어요' });
  }
};
