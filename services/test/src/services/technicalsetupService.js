module.exports.checkTechnicalSetup = function(queryParams) {
    const { endpoint, checklist } = queryParams;
    
    if (!endpoint || !checklist) {
        throw new Error("Parametri obbligatori mancanti: 'endpoint' e 'checklist'");
    }

    // Converti checklist da stringa a array se necessario
    const checklistArray = Array.isArray(checklist) ? checklist : checklist.split(',');
    
    const result = {};
    let allReady = true;
    
    for (const item of checklistArray) {
        const status = Math.random() < 0.8;
        result[item.trim()] = status;
        if (!status) allReady = false;
    }

    return {
        ready: allReady,
        checklist: result
    };
}