const service = require('../services/protocolreviewService.js');

module.exports.submitProtocolForReview = function submitProtocolForReview(req, res) {
    service.submitProtocolForReview(req, res);
}

