const protocolreviewService = require('../services/protocolreviewService');

module.exports.submitProtocolForReview = function (req, res) {
    protocolreviewService.submitProtocolForReview(req, res);
};