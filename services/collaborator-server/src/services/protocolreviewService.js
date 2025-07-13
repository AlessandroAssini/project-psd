module.exports.submitProtocolForReview = function submitProtocolForReview(req, res) {
    // 30-second timer to force exit if no response is sent
    let responded = false;
    const timeout = setTimeout(() => {
        if (!responded) {
            responded = true;
            console.log('submitProtocolForReview: 30 seconds passed, no response sent. Exiting function.');
        }
    }, 30000);

    // Immediate validation of input
    const protocol = req.body;
    if (!protocol || typeof protocol !== 'object' || !protocol.protocolId || !protocol.title || !protocol.content) {
        if (!responded) {
            responded = true;
            clearTimeout(timeout);
            console.log('submitProtocolForReview: Sending 400 response for invalid input');
            return res.status(400).send({
                error: 'Invalid protocol format: missing protocolId, title, or content.'
            });
        }
        return;
    }

    // Random delay between 5 and 40 seconds
    const delay = Math.floor(Math.random() * (40000 - 5000 + 1)) + 5000;
    console.log(`Reply will be sent after a delay of ${Math.round(delay / 1000)} seconds.`);

    setTimeout(() => {
        if (responded) return;
        
        // Simulate review outcome
        const approved = Math.random() < 0.8; // 75% chance of approval
        
        let responsePayload;

        if (approved) {
            console.log('Protocol approved:', JSON.stringify(protocol, null, 2));
            responsePayload = {
                approved: true,
                modificationRequests: []
            };
        } else {
            console.log('Protocol not approved:', JSON.stringify(protocol, null, 2));
            const requests = [
                'Provide detailed methodology',
                'Include patient eligibility criteria',
                'Clarify data collection procedures'
            ];
            console.log('Modification requests needed:', JSON.stringify(requests, null, 2));
            responsePayload = {
                approved: false,
                modificationRequests: requests
            };
        }

        // Send properly formatted response
        responded = true;
        clearTimeout(timeout);
        console.log('submitProtocolForReview: Sending 200 response');
        res.set('Content-Type', 'application/json; charset=utf-8');
        res.status(200).send(responsePayload);
    }, delay);
};
