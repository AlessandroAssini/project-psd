module.exports.checkTechnicalSetup = function(req, res) {

    const { endpoint, checklist } = req.body;
    // Log only relevant fields to avoid circular structure errors
    // console.log('checkTechnicalSetup called with:', {
    //   endpoint: endpoint,
    //   checklist: checklist 
    // });
    
    if (!endpoint || !checklist) {
        throw new Error("Missing required parameters: 'endpoint' and 'checklist'");
    }

    const result = {};
    let allReady = true;
    for (const item of checklist) {
        const status = Math.random() < 0.8;
        result[item.trim()] = status;
        if (!status) allReady = false;
    }

    // console.log('Technical setup check result:', { ready: allReady, checklist: result });

    let responded = false;
    // Timer 1: 30s timeout
    const timeoutId = setTimeout(() => {
        if (!responded) {
            responded = true;
            console.log('submitProtocolForReview: 30 seconds passed. Sending timeout response.');
        }
    }, 30000);

    // Timer 2: random delay (5-40s)
    const randomDelay = Math.floor(Math.random() * (40000 - 5000 + 1)) + 5000;
    console.log(`Reply will be sent after a delay of ${Math.round(randomDelay / 1000)} seconds.`);
    setTimeout(() => {
        if (!responded) {
            responded = true;
            clearTimeout(timeoutId);
            res.set('Content-Type', 'application/json; charset=utf-8');
            console.log('Sending response:', { 
                ready: allReady,
                checklist: result
            });
            res.send({ 
                ready: allReady,
                checklist: result
            });
        }
    }, randomDelay);
}