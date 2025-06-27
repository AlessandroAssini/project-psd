module.exports.submitProtocolForReview = function submitProtocolForReview(protocol) {
  // Log function invocation and input
  console.log('submitProtocolForReview called with:', JSON.stringify(protocol, null, 2));
  // Minimal input validation
  if (!protocol || typeof protocol !== 'object' || !protocol.protocolId || !protocol.title || !protocol.content) {
    // Instead of throwing, always resolve with a valid ReviewOutcome object
    return Promise.resolve({
      approved: false,
      modificationRequests: ['Invalid protocol format: missing protocolId, title, or content.']
    });
  }

  // Return a Promise to handle async response
  return new Promise((resolve) => {
    let responseSent = false;
    setTimeout(() => {
      if (!responseSent) {
        console.log('processDSA: 30 seconds passed, no response sent. Exiting function.');
      }
    }, 30000);

    // Random delay between 10s and 60s for sending the response
    const randomDelay = Math.floor(Math.random() * (60000 - 10000 + 1)) + 10000;
    console.log('Random delay for protocol review response (ms):', randomDelay);

    setTimeout(() => {
      // Random approval: 60% true, 40% false
      const approved = Math.random() < 0.6;
      responseSent = true;
      if (approved) {
        console.log('Protocol approved:', JSON.stringify(protocol, null, 2));
        console.log('No modification requests needed.');
        resolve({
          approved: true,
          modificationRequests: [] // Always included to match schema
        });
      } else {
        console.log('Protocol not approved:', JSON.stringify(protocol, null, 2));
        const requests = [
          'Provide detailed methodology',
          'Include patient eligibility criteria',
          'Clarify data collection procedures'
        ];
        console.log('Modification requests needed:', JSON.stringify(requests, null, 2));
        resolve({
          approved: false,
          modificationRequests: requests
        });
      }
    }, randomDelay);
  });
};
