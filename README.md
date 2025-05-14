# CLINICAL TRIAL

This project aims to model the process of defining a clinical trial, capturing the interactions among key stakeholders and ensuring a structured workflow. The model will the approval mechanisms necessary for conducting a clinical trial in a hospital setting.

The process involves three main types of actors:

- Initiator Hospital: The hospital that originates the research idea and defines the clinical trial protocol.
- Collaborator Hospitals: Other hospitals participating in the trial by running the experiment based on the protocol set by the initiator and using their own data.
- Ethical Committees: The regulatory body responsible for approving the trial protocol, one per Hospital.

## Members:

* member A (Nicolo' Bossi, 10710040)
* member B (Alessandro Assini, 10726342)
* member C (Alessio Bezzi, 10710931)

## Choreographed process

### Description


The collaboration begins with an **initiator**, who proposes a clinical research idea to a group of potential collaborators.

Each collaborator has **7 days to provide feasibility feedback**. During this time, collaborators who are interested and capable of contributing to the research idea confirm their participation. Those who are not interested or unable to participate due to feasibility constraints are no longer considered active collaborators.

Once the initiator identifies the collaborators who wish to take part in the research, the process of defining the trial protocol begins. The initiator prepares and sends a **draft protocol** to each collaborator and awaits their responses. If all collaborators agree with the draft, the initiator formally sends the approved protocol back to them. If not, the initiator revises the protocol based on the received feedback and resubmits it for review.

This **iterative process continues until all collaborators reach a consensus** on the final version of the protocol.

Following protocol agreement, **all collaborators proceed to sign a data sharing agreement**, ensuring that all parties agree to the terms of data usage, access, and dissemination.

Afterward, the **initiator handles the technical setup** required to support the execution of the clinical trial. This may involve configuring systems, setting up secure communication channels, establishing data repositories, or preparing tools and platforms to facilitate collaborative work.


### Image

![BPMN Choreography diagram](images/png/bpmn/choreography_model.png)

[pdf version](images/pdf/bpmn/choreography_model.pdf)

## Collaboration Diagram

Collaboration diagram of the initiator

![BPMN Collaborator diagram](images/png/bpmn/clinicaltrial_collaboration.png)

[pdf version](images/pdf/bpmn/clinicaltrial_collaboration.pdf)

## Petri Net

Petri Net of the collaboration diagram above

![Petri Net of the Collaborator diagram](images/png/petri/petrinet.png)

[pdf version](images/pdf/petri/petrinet.pdf)

[Petri Nets of the subprocesses](processes/petri/subprocess)

## Third party services

- **TrialConnect**
- **Collaborator-server**

### TrialConnect

This service defines the RESTful API. It enables the initiator to search collaborator applyng filters.

**🔧 Available Endpoints**

**GET /collaborators**

This endpoint allows users to search for clinical trial collaborators based on research criteria.
- The request includes query parameters such as disease area, country, trial phase, institution, and general keywords.
- The response is a JSON array of `Collaborator` objects matching the filters applied:
    `{
        "id": "collab_123",
        "name": "Dr. Jane Smith",
        "email": "jane.smith@example.org",
        "affiliation": "University Hospital Zurich",
        "expertise": ["Oncology", "Immunotherapy"],
        "trial_experience": ["I", "II", "III"],
        "location": "Switzerland"
    }`
- Response code: `200 OK` (successful), `400 Bad Request`, or `500 Internal Server Error`

**📘 Interaction Flow**

**Search Collaborators** – The Initiator uses this endpoint to find suitable collaborators based on expertise, location, and trial phase experience.

### Collaborator-server

This service defines the RESTful API exposed by a research Collaborators. It enables interactions with the Initiator (Research Lab) during the setup and negotiation phases of a clinical trial.

**🔧 Available Endpoints**

**1. POST /feasibility-check**  
This endpoint allows the Initiator to send a Research Idea and ask whether the Collaborator is available and able to participate.  
- The request body contains a `ResearchIdea` object with the following fields: title, clinical area, estimated duration, and required resources.  
- The response is a JSON object:  
  `{ "feasible": true or false, "notes": "optional notes from the Collaborator" }`  
- Response code: `200 OK`

**2. POST /protocol-review**  
This endpoint allows the Collaborator to review a draft version of the research protocol.  
- The request body contains a `ProtocolDraft` object, including: version, objectives, methods, schedule, and inclusion criteria.  
- The response is a JSON object:  
  `{ "approved": true or false, "requestedChanges": [ list of change requests ] }`  
- Response code: `200 OK`

**3. POST /protocol-final**  
After all feedback and approvals are collected, the Initiator sends the final protocol version. The Collaborator uses this endpoint to confirm participation.  
- The request body includes a `FinalProtocol` object: id of the draft, version number, and attachments.  
- The response is a JSON object:  
  `{ "accepted": true or false, "notes": "optional notes from the Collaborator" }`  
- Response code: `200 OK`

**4. POST /data-agreements**  
This endpoint is used to send the Data Sharing Agreement for digital signature.  
- The request body contains a `DataSharingAgreement` object: base64-encoded PDF, its hash, and validity dates.  
- The response is a JSON object:  
  `{ "signed": true or false, "signatureId": "unique ID if signed" }`  
- Response code: `201 Created`

**5. POST /technical-setup**  
The Collaborator receives configuration details (e.g., VPN, access credentials, endpoints) and reports readiness.  
- The request body contains a `TechnicalSetup` object: list of endpoints, access credentials, and optional test dataset.  
- The response is a JSON object:  
  `{ "ready": true or false, "checklist": { "dbAccess": true, "vpn": true, ... } }`  
- Response code: `200 OK`

**📘 Interaction Flow**

1. **Feasibility Check** – The Initiator sends the Research Idea and asks each Collaborator if they are able to join.
2. **Protocol Review** – Collaborators review the protocol draft and request modifications if necessary.
3. **Protocol Final** – The final version of the protocol is sent for confirmation and formal agreement.
4. **Data Agreement** – The Collaborator signs the data agreement, establishing roles and responsibilities for data processing.
5. **Technical Setup** – The Collaborator receives IT configuration details and confirms technical readiness.

## Executable process

place here an image of the BPMN diagram corresponding to the executable model of the ClinicalTrial process
