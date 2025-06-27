const protocolreviewService = require('../services/protocolreviewService');

module.exports.submitProtocolForReview = function (req, res) {
  try {
    
    const result = protocolreviewService.submitProtocolForReview(req.body);

    res.setHeader('Content-Type', 'application/json');
    return res.status(200).send(result);
  } catch (err) {
    // console.error("❌ ERRORE:", err.message);
    return res.status(400).json({ error: err.message });
  }
};
