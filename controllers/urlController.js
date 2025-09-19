const urlService = require("../services/urlService");

exports.createShortUrl = (req, res) => {
  try {
    const result = urlService.createShortUrl(req.body || {});
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getStats = (req, res) => {
  try {
    const result = urlService.getStats(req.params.code);
    res.json(result);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

exports.redirect = (req, res) => {
  try {
    const longUrl = urlService.redirect(req.params.code, {
      referrer: req.get("Referrer"),
      ip: req.ip,
    });
    res.redirect(longUrl);
  } catch (err) {
    res.status(410).json({ error: err.message });
  }
};
