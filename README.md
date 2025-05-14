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

![BPMN Collaborator diagram](images/png/bpmn/collaborator_model.png)

[pdf version](images/pdf/bpmn/collaborator_model.pdf)

## Petri Net

Petri Net of the collaboration diagram above

![Petri Net of the Collaborator diagram](images/png/petri/petrinet.png)

[pdf version](images/pdf/petri/petrinet.pdf)

[Petri Nets of the subprocesses](processes/petri/subprocess)

## Third party services

- **TrialConnect**: service used to retrieve collaborators

## Executable process

place here an image of the BPMN diagram corresponding to the executable model of the ClinicalTrial process
