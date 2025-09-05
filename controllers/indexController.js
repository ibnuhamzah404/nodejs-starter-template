const db = require('../models/db');

exports.index = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT NOW() as time');
    
    const rawTime = new Date(rows[0].time);
    const formatted = rawTime.toLocaleString('id-ID', {
      timeZone: 'Asia/Jakarta'
    });

    res.json({ server_time: formatted });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

