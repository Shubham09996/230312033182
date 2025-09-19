const { urls } = require("../models/urlModel");
const generateCode = require("../utils/generateCode");

function createShortUrl({ url, validity = 30, shortcode }) {
  if (!url) throw new Error("URL is required");

  if (!shortcode) {
    shortcode = generateCode(6);
    while (urls[shortcode]) {
      shortcode = generateCode(6);
    }
  } else {
    if (urls[shortcode]) throw new Error("Shortcode already exists");
    if (!/^[a-zA-Z0-9]{3,20}$/.test(shortcode)) throw new Error("Invalid shortcode");
  }

  const expiry = new Date(Date.now() + validity * 60000).toISOString();

  urls[shortcode] = {
    url,
    shortcode,
    expiry,
    createdAt: new Date().toISOString(),
    clicks: [],
  };

  return {
    shortLink: `http://localhost:3000/${shortcode}`,
    expiry,
  };
}

function getStats(shortcode) {
  const data = urls[shortcode];
  if (!data) throw new Error("Shortcode not found");

  return {
    originalUrl: data.url,
    createdAt: data.createdAt,
    expiry: data.expiry,
    totalClicks: data.clicks.length,
    clicks: data.clicks,
  };
}

function redirect(shortcode, meta) {
  const data = urls[shortcode];
  if (!data) throw new Error("Shortcode not found");

  if (new Date() > new Date(data.expiry)) throw new Error("Link expired");

  data.clicks.push({
    timestamp: new Date().toISOString(),
    referrer: meta.referrer || "unknown",
    ip: meta.ip || "unknown",
  });

  return data.url;
}

module.exports = { createShortUrl, getStats, redirect };
