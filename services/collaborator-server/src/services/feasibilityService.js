module.exports.checkFeasibility = function checkFeasibility(req, res) {
    res.set('Content-Type', 'application/json; charset=utf-8');

    
    if (!req.body || !req.body.title) {
        return res.status(400).send({ error: "Missing required field: title" });
    }
    // Log the received research idea with timestamp
    const startTime = new Date();
    console.log(`[${startTime.toISOString()}] Received feasibility check for: "${req.body.title}"`);

    let responded = false;
    // Timer to force exit after 30 seconds
    const timeout = setTimeout(() => {
        if (!responded) {
            responded = true;
            console.log(`[${new Date().toISOString()}] checkFeasibility: 30 seconds passed, no response sent. Exiting function for "${req.body.title}".`);
            // Do not send a response if already sent or if time exceeded
        }
    }, 30000);
    
    // Random delay between 5 and 40 seconds
    const delay = Math.floor(Math.random() * (40000 - 5000 + 1)) + 5000;
        console.log(`Reply will be sent after a delay of ${Math.round(delay / 1000)} seconds.`);
    setTimeout(() => {
        if (responded) return;
        // Random feasibility result (60% true, 40% false)
        const feasible = Math.random() < 0.6;
        
        // Enhanced reason pools with more clinical trial-specific responses
        const positiveReasons = [
            "Adequate participant pool available in target demographic",
            "Sufficient budget allocation for Phase II trial",
            "IRB pre-approval indication positive",
            "Required medical equipment already on-site",
            "Principal Investigator available for study duration",
            "Timeline aligns with grant funding cycles",
            "Strong preliminary data from similar studies",
            "Low-risk protocol with standard interventions",
            "Clinical research unit has capacity",
            "Therapeutic area matches site specialization"
        ];
        
        const negativeReasons = [
            "Insufficient eligible participants in catchment area",
            "Budget exceeds available funding by 40%",
            "Ethical concerns raised during preliminary review",
            "Required MRI machine unavailable Q3-Q4",
            "Lack of sub-specialty expertise for rare condition",
            "Timeline conflicts with competing multicenter study",
            "Protocol conflicts with existing NCT-registered trial",
            "FDA requires additional preclinical data",
            "Site lacks required GCP certification",
            "Patient recruitment would exceed standard of care limits"
        ];
        
        // Select 1-4 random reasons (increased from 1-3)
        const reasonCount = Math.floor(Math.random() * 4) + 1;
        const reasons = [];
        
        // Shuffle the appropriate reason pool
        const shuffledReasons = shuffleArray(feasible ? positiveReasons : negativeReasons);
        
        // Select unique reasons
        for (let i = 0; i < Math.min(reasonCount, shuffledReasons.length); i++) {
            reasons.push(shuffledReasons[i]);
        }
        
        // Construct response
        const response = {
            feasible: feasible,
            reasons: reasons,
            processingTime: `${delay/1000} seconds`,
            timestamp: new Date().toISOString()
        };
        
        const endTime = new Date();
        const totalTime = (endTime - startTime)/1000;
        responded = true;
        clearTimeout(timeout);
        console.log(`[${endTime.toISOString()}] Completed in ${totalTime}s for "${req.body.title}":`, 
            `${feasible ? 'FEASIBLE' : 'NOT FEASIBLE'} - ${reasons.join('; ')}`);
        
        
        res.status(200).send(response);
    }, delay);
};

// Enhanced Fisher-Yates shuffle with ES6 features
function shuffleArray(array) {
    const arr = [...array]; // Create copy to avoid mutation
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
