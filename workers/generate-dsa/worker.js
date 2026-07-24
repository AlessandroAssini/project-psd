import { Camunda8 } from '@camunda8/sdk';

const camunda = new Camunda8({
	ZEEBE_ADDRESS: 'localhost:26500',
	//ZEEBE_REST_ADDRESS: 'http://localhost:8088',
	ZEEBE_CLIENT_ID: process.env.ZEEBE_CLIENT_ID || 'zeebe',
	ZEEBE_CLIENT_SECRET: process.env.ZEEBE_CLIENT_SECRET,
	CAMUNDA_OAUTH_STRATEGY: 'OAUTH',
	CAMUNDA_OAUTH_URL:
		'http://localhost:18080/auth/realms/camunda-platform/protocol/openid-connect/token',
	CAMUNDA_TASKLIST_BASE_URL: 'http://localhost:8082',
	CAMUNDA_OPERATE_BASE_URL: 'http://localhost:8081',
	CAMUNDA_OPTIMIZE_BASE_URL: 'http://localhost:8083',
	CAMUNDA_MODELER_BASE_URL: 'http://localhost:8070/api',
	CAMUNDA_TENANT_ID: '', // We can override values in the env by passing an empty string value
	CAMUNDA_SECURE_CONNECTION: false
})

const zeebe = camunda.getZeebeGrpcApiClient();

const worker = zeebe.createWorker({
    taskType: 'generate-dsa-worker',
    taskHandler: async (job) => {
    console.log("Handling job: "+ job.key + job.type + "with payload " + JSON.stringify(job));
    const {collaborators_id, title} = job.variables;

    const agreement_id = `DSA-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

    // Document structure
    const dsaDocument = {
        agreement_id: agreement_id,
        study_title: title,
        initiator_org: 'Research Institute of Health',
        collaborators: collaborators_id,
        data_types: ['deidentified_patient_data', 'clinical_outcomes'],
        validity_period: {
            start: new Date().toISOString().split('T')[0],
            end: new Date(Date.now() + 365*24*60*60*1000*3).toISOString().split('T')[0]
        },
        security_profile: 'Level2_EncryptedAtRest',
        signature_status: 'PENDING',
        generated_at: new Date().toISOString(),
        clauses: [
          'Data shall be used exclusively for the approved research protocol',
          'All data transfers must use AES-256 encryption',
          'Data retention period: 3 years post-study completion'
        ]
      };

    return job.complete({
      dsa: {
        dsaDocument,
        agreement_id
      }
    });
  },
});






