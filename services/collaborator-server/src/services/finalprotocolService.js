module.exports.submitFinalProtocol = function submitFinalProtocol(req, res) {
    const { protocolId, title, content } = req.body;

    if (!protocolId || !title || !content) {
        return res.status(400).send({ error: "Invalid protocol format" });
    }
    
    res.set('Content-Type', 'application/json; charset=utf-8');
    res.status(200).send({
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

