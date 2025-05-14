const service = require('../services/protocolreviewService.js');

module.exports.reviewProtocolDraft = function reviewProtocolDraft(req, res) {
    service.reviewProtocolDraft(req, res);
}

