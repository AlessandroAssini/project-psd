const protocolreviewService = require('../services/protocolreviewService');

module.exports.submitProtocolForReview = async function (req, res) {
  try {
    const result = await protocolreviewService.submitProtocolForReview(req.body);
    res.setHeader('Content-Type', 'application/json');
    return res.status(200).json(result);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};
