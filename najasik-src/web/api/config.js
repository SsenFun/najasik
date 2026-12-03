// 브라우저에 알려줘도 되는 공개 설정만 내보내요.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    url: process.env.SUPABASE_URL || '',
    key: process.env.SUPABASE_ANON_KEY || '',
    kakao: process.env.KAKAO_REST_API_KEY || ''
  });
};
