const service = require('../services/collaboratorsService.js');

module.exports.searchCollaborators = function searchCollaborators(req, res) {
    service.searchCollaborators(req, res);
}

