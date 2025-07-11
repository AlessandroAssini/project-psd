module.exports.submitFinalProtocol = function submitFinalProtocol(req, res) {
    
    res.set('Content-Type', 'application/json; charset=utf-8');
    res.send({
        protocolId: req.body.protocolId,
        status: "ACCEPTED",
        submittedAt: new Date().toISOString()
    });
    console.log('Final protocol submission response sent:', {
        protocolId: req.body.protocolId,
        status: "ACCEPTED",
        submittedAt: new Date().toISOString()
    });
}

