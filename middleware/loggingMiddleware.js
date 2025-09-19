const axios = require("axios");
const logger = require("../config/logger");

const loggingMiddleware = async (req, res, next) => {
  logger.info(`Incoming Request: ${req.method} ${req.originalUrl}`);
  logger.info(`Request Body: ${JSON.stringify(req.body)}`);

  try {
    const externalRes = await axios.get("http://20.244.56.144/evaluation-service/logs");
    logger.info(`External API Logs Received: ${JSON.stringify(externalRes.data).slice(0, 200)}...`);
  } catch (err) {
    logger.warn(`Could not fetch external logs: ${err.message}`);
  }

  const originalSend = res.send;
  res.send = function (body) {
    logger.info(`Response Status: ${res.statusCode}`);
    logger.info(`Response Body: ${body}`);
    return originalSend.call(this, body);
  };

  next();
};

module.exports = loggingMiddleware;
