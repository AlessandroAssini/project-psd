const service = require('../services/collaboratorsService.js');

module.exports.getCollaborators = function getCollaborators(req, res) {
    service.getCollaborators(req, res);
}

