
/* =====================================
   ZUNORO TV - SERVER HEALTH CHECK
   ===================================== */

module.exports = async function handler(req, res) {

  res.setHeader(
    'Content-Type',
    'application/json; charset=utf-8'
  );

  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    return res.status(405).json({
      success: false,
      status: 'method_not_allowed'
    });
  }

  return res.status(200).json({
    success: true,
    app: 'ZUNORO TV',
    service: 'Video Server',
    status: 'online',
    timestamp: new Date().toISOString(),
    services: {
      youtube: Boolean(process.env.YOUTUBE_API_KEY)
    }
  });

};
