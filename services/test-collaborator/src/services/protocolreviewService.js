module.exports.submitProtocolForReview = function submitProtocolForReview(req) {
  const protocol = req.body;
  
  console.log('submitProtocolForReview called with:', {
    protocolId: protocol?.protocolId,
    title: protocol?.title,
    content: protocol?.content
  });
  
  // Enhanced validation
  if (!protocol || 
      !protocol.protocolId || typeof protocol.protocolId !== 'string' ||
      !protocol.title || typeof protocol.title !== 'string' ||
      !protocol.content || typeof protocol.content !== 'string') {
    return Promise.resolve({
      approved: false,
      modificationRequests: ['Invalid protocol format: missing or invalid protocolId, title, or content.']
    });
  }

  return new Promise((resolve) => {
    let responseSent = false;
    
    const timeoutId = setTimeout(() => {
      if (!responseSent) {
        console.log('submitProtocolForReview: 30 seconds passed. Sending timeout response.');
        responseSent = true;
        resolve({
          approved: false,
          modificationRequests: ['Review timed out after 30 seconds']
        });
      }
    }, 30000);

    const randomDelay = Math.floor(Math.random() * 50000) + 10000;
    console.log(`Random delay for ${protocol.protocolId}: ${randomDelay}ms`);

    setTimeout(() => {
      if (responseSent) return;
      
      responseSent = true;
      clearTimeout(timeoutId);
      
      const approved = Math.random() < 0.6;
      if (approved) {
        console.log(`Protocol ${protocol.protocolId} approved`);
        resolve({ 
          approved: true, 
          modificationRequests: [] 
        });
      } else {
        const requests = [
          'Provide detailed methodology',
          'Include patient eligibility criteria',
          'Clarify data collection procedures'
        ];
        console.log(`Modification requests for ${protocol.protocolId}:`, requests);
        resolve({ 
          approved: false, 
          modificationRequests: requests 
        });
      }
    }, randomDelay);
  });
};