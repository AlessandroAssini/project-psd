module.exports.submitProtocolForReview = function submitProtocolForReview(protocol) {
  // Validazione input minima
  if (!protocol || typeof protocol !== 'object' || !protocol.protocolId || !protocol.title || !protocol.content) {
    throw new Error('Invalid protocol format');
  }

  // Approvazione casuale: 60% true, 40% false
  const approved = Math.random() < 0.6;

  if (approved) {
    //print 
    console.log("Protocollo approvato:", JSON.stringify(protocol, null, 2));
    console.log("Nessuna richiesta di modifica necessaria.");
    return {
      approved: true,
      modificationRequests: [] // Sempre incluso per rispettare lo schema
    };
  } else {
    //console log per debug
    console.log("Protocollo non approvato:", JSON.stringify(protocol, null, 2));
    console.log("Richieste di modifica necessarie:", JSON.stringify([
        "Provide detailed methodology",
        "Include patient eligibility criteria",
        "Clarify data collection procedures"
        ], null, 2));
        
    return {
      approved: false,
      modificationRequests: [
        "Provide detailed methodology",
        "Include patient eligibility criteria",
        "Clarify data collection procedures"
      ]
    };
  }
};
