const technicalsetupService = require('../services/technicalsetupService');

module.exports.checkTechnicalSetup = function (req, res) {
  try {
    const result = technicalsetupService.checkTechnicalSetup(req.query);
    res.setHeader('Content-Type', 'application/json');
    return res.status(200).send(result);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}