module.exports.submitProtocolForReview = function (req, res) {
    // Timer di 30 secondi per forzare l'uscita se non si risponde
    let responded = false;
    const timeout = setTimeout(() => {
        if (!responded) {
            responded = true;
            console.log('submitProtocolForReview: 30 seconds passed, no response sent. Exiting function.');
        }
    }, 30000);

    // Validazione immediata dell'input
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

    // Delay casuale tra 10 e 60 secondi
    const randomDelay = Math.floor(Math.random() * (50000 - 10000 + 1)) + 10000;
    console.log(`Reply will be sent after a delay of ${Math.round(randomDelay / 1000)} seconds.`);

    setTimeout(() => {
        if (responded) return;
        
        // Simulazione esito revisione
        const approved = Math.random() < 0.6;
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

        // Invia la risposta correttamente formattata
        responded = true;
        clearTimeout(timeout);
        console.log('submitProtocolForReview: Sending 200 response');
        res.set('Content-Type', 'application/json; charset=utf-8');
        res.status(200).send(responsePayload);
    }, randomDelay);
};