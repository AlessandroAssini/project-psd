module.exports.processDSA = function processDSA(req, res) {
    let responded = false;
    // Timer to force exit after 30 seconds
    const timeout = setTimeout(() => {
        if (!responded) {
            responded = true;
            console.log('processDSA: 30 seconds passed, no response sent. Exiting function.');
            // Do not send a response if already sent or if time exceeded
        }
    }, 30000);

    // Random delay between 5 and 40 seconds
    const delay = Math.floor(Math.random() * (40000 - 5000 + 1)) + 5000;
    console.log(`Reply will be sent after a delay of ${Math.round(delay / 1000)} seconds.`);
    setTimeout(() => {
        if (responded) return;
        const { id, dsaDocument } = req.body || {};

        // Basic validation
        if (!id || !dsaDocument || !dsaDocument.signature_status) {
            responded = true;
            clearTimeout(timeout);
            console.log('processDSA: Sending 400 response');
            return res.status(400).send({ error: "Invalid DSA input" });
        }

        if (dsaDocument.signature_status === "SIGNED") {
            responded = true;
            clearTimeout(timeout);
            console.log('processDSA: Sending 409 response');
            return res.status(409).send({ error: "Signature conflict (already signed)"});
        }

        // Prepare signed DSA document
        const signedDSA = {
            ...dsaDocument,
            signature_status: "SIGNED",
            signed_at: new Date().toISOString()
        };

        res.set('Content-Type', 'application/json; charset=utf-8');
        responded = true;
        clearTimeout(timeout);
        console.log('processDSA: Sending 200 response');
        res.status(200).send({
            id,
            dsaDocument: signedDSA
        });
    }, delay);
}

