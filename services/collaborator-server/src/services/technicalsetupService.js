// In-memory store for submitted setups
const setups = new Map();

module.exports.submitTechnicalSetup = function submitTechnicalSetup(req, res) {
    res.set('Content-Type', 'application/json; charset=utf-8');
    const { endpoint, requirements } = req.body;
    if (!endpoint || !requirements) {
        return res.status(400).send({ error: 'Missing required parameters: endpoint and requirements' });
    }
    const setupId = `setup-${Date.now()}`;
    // store endpoint and requirements array
    setups.set(setupId, { endpoint, requirements });

    res.status(200).send({
        setupId,
        status: 'SUBMITTED',
        submittedAt: new Date().toISOString()
    });
};

module.exports.checkTechnicalSetupStatus = async function checkTechnicalSetupStatus(req, res) {
     res.set('Content-Type', 'application/json; charset=utf-8');

     const { setupId } = req.query;
     // Validate setupId
     
     if (!setupId) {
        return res.status(400).send({ error: 'Invalid or missing setupId parameter' });
    }
    if (!setups.has(setupId)) {
        return res.status(404).send({ error: 'Technical setup not found' });
    }

     const setupData = setups.get(setupId);
     const requirements = setupData.requirements || [];
     
     // Ensure requirements is an array
     if (!Array.isArray(requirements)) {
         return res.status(400).send({ error: 'Invalid requirements data' });
     }

     // extract only the names from requirements
     const requirementNames = requirements.map(r => r.name);

     const result = {};
     let allReady = true;
     
     // Get previous checklist status if it exists
     const previousStatus = setupData.checklistStatus || {};
     
     for (const itemName of requirementNames) {
         const itemKey = itemName;
         // If the item was previously true, keep it true
         // If it was false or doesn't exist, randomly assign true/false
         if (previousStatus[itemKey] === true) {
             result[itemKey] = true;
         } else {
             const status = Math.random() < 0.65;
             result[itemKey] = status;
         }
         
         if (!result[itemKey]) allReady = false;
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
             
             // Update the setups with the new checklist status
             const currentSetup = setups.get(setupId);
             setups.set(setupId, {
                 ...currentSetup,
                 ready: allReady,
                 checklistStatus: result,
                 lastChecked: new Date().toISOString()
             });
             
             res.set('Content-Type', 'application/json; charset=utf-8');
             console.log('Sending response:', { 
                 ready: allReady,
                 checklist: result
             });
             res.status(200).send({ 
                 ready: allReady,
                 checklist: result
             });
         }
     }, randomDelay);
}