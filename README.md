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

![Petri Net of the Collaborator diagram](images/png/petri/initiator_petri.png)

[pdf version](images/pdf/petri/initiator_petri.pdf)

[Petri Nets of the subprocesses](processes/petri/sub-processes)

## Third party services

- **TrialConnect**
- **Collaborator-server**

### 1. TrialConnect API

**Description**: API for discovering research lab collaborators for clinical trials  
**Version**: 1.0.0  
**Base URL**:
- Production: `https://trialconnect.psd.polimi.it/v1`
- Test: `https://localhost:8080/v1`

#### Endpoints

##### GET `/collaborators`
Finds research lab collaborators matching criteria.

**Parameters**:
| Name | Type | Location | Required | Description | Example |
|------|------|----------|----------|-------------|---------|
| `disease_area` | string | query | No | Disease specialization filter | `oncology` |

**Response**:
**200 OK**: Returns array of collaborators
  ```json
    {
      "lab_id": "lab-7890",
      "lab_name": "Genomics Research Center",
      "institution": "Stanford University",
      "disease_specialties": ["oncology", "immunology"],
      "location": "Palo Alto, CA",
      "contact_email": "research@genomics.stanford.edu",
      "certifications": ["CLIA", "CAP"],
      "endpoint": "https://trialconnect.psd.polimi.it/v1/collaborators/lab-7890"
    }
  ```

### 2. Clinical Research API

This service defines the RESTful API exposed by a research Collaborators. It enables interactions with the Initiator (Research Lab) during the setup and negotiation phases of a clinical trial.

**Description**: Comprehensive API for clinical research workflows
**Version**: 1.2.0
**Base URL**:
- Production: `https://clinical.example.com/v1`
- Development: `http://localhost:8080/v1`

#### Endpoints

##### POST `/collaborator`
Checks feasibility of a research idea.

**Request Body**:
  ```json
    {
      "title": "Effects of caffeine on cognitive function",
      "keywords": ["caffeine", "cognitive decline", "geriatrics"]
    }
  ```

**Response**:
  ```json
    {
      "feasible": true,
      "reasons": [
        "Adequate sample size available",
        "Required equipment accessible"
      ]
    }
  ```

##### POST `/protocol-review`
Submits protocol draft for review.

**Request Body**:
  ```json
    {
      "protocolId": "prot-2025-001",
      "title": "Double-blind trial on Drug X",
      "content": "Trial aims to evaluate Drug X efficacy..."
    }
  ```

**Response**:
  ```json
    {
      "approved": false,
      "modificationRequests": [
        "Increase sample size to 200 participants",
        "Add control group"
      ]
    }
  ```

##### POST `/finalprotocol`
Submits final approved protocol.

**Request Body**:
  ```json
    {
      "protocolId": "prot-2025-001",
      "title": "Final Protocol: Drug X Trial",
      "content": "Final approved content..."
    }
  ```

**Response**:
  ```json
    {
      "protocolId": "prot-2025-001",
      "status": "ACCEPTED",
      "submittedAt": "2025-03-15T10:30:45Z"
    }
  ```

##### POST `/dataagreement`
Processes Data Sharing Agreement (DSA).

**Request Body**:
  ```json
    {
      "id": "DSA-2023-06-25-ABC123",
      "dsaDocument": {
        "agreement_id": "DSA-2023-06-25-ABC123",
        "study_title": "COVID-19 Vaccine Study",
        "initiator_org": "Research Institute",
        "collaborators": ["collab-001", "collab-002"],
        "data_types": ["deidentified_patient_data"],
        "validity_period": {"start": "2023-06-25", "end": "2026-06-25"},
        "security_profile": "Level2_EncryptedAtRest",
        "signature_status": "PENDING",
        "generated_at": "2023-06-25T14:30:00.000Z",
        "clauses": ["Data usage restricted to approved research"]
      }
    }
  ```

**Response**:
  ```json
    {
      "id": "DSA-2023-06-25-ABC123",
      "dsaDocument": {
        "agreement_id": "DSA-2023-06-25-ABC123",
        "study_title": "COVID-19 Vaccine Study",
        "initiator_org": "Research Institute",
        "collaborators": ["collab-001", "collab-002"],
        "data_types": ["deidentified_patient_data"],
        "validity_period": {"start": "2023-06-25", "end": "2026-06-25"},
        "security_profile": "Level2_EncryptedAtRest",
        "signature_status": "SIGNED",
        "signed_at": "2023-06-25T14:32:15.000Z",
        "generated_at": "2023-06-25T14:30:00.000Z",
        "clauses": ["Data usage restricted to approved research"]
      }
    }
  ```

##### POST `/technical-setup`
Verifies technical configuration readiness.

**Request Body**:
  ```json
    {
      "endpoint": "https://research-initiator.example.com/api",
      "checklist": ["vpn", "dbAccess", "apiCredentials"]
    }
  ```

**Response**:
  ```json
    {
      "ready": true,
      "checklist": {
        "vpn": true,
        "dbAccess": true,
        "apiCredentials": true
      }
    }
  ```

## Executable process
Executable BPMN model of the initiator process:

![Camunda Executable](images/png/executable/initiator_executable.png)

[pdf version](images/pdf/executable/initiator_executable.pdf)
