const service = require('../services/dataagreementsService.js');

module.exports.signDataAgreement = function signDataAgreement(req, res) {
    service.signDataAgreement(req, res);
}

