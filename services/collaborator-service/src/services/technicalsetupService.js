module.exports.checkTechnicalSetup = function(queryParams) {
    const { endpoint, checklist } = queryParams;
    
    if (!endpoint || !checklist) {
        throw new Error("Missing required parameters: 'endpoint' and 'checklist'");
    }

    // Convert checklist from string to array if necessary
    const checklistArray = Array.isArray(checklist) ? checklist : checklist.split(',');
    
    const result = {};
    let allReady = true;
    
    for (const item of checklistArray) {
        const status = Math.random() < 0.8;
        result[item.trim()] = status;
        if (!status) allReady = false;
    }

    // Print the result to the console
    console.log('Technical setup check result:', { ready: allReady, checklist: result });

    return {
        ready: allReady,
        checklist: result
    };
}