# CLINICAL TRIAL
This project aims to model the process of defining a clinical trial, capturing the interactions among key stakeholders and ensuring a structured workflow. The model will the approval mechanisms necessary for conducting a clinical trial in a hospital setting.

The process involves three main types of actors:
- Initiator Hospital: The hospital that originates the research idea and defines the clinical trial protocol.
- Collaborator Hospitals: Other hospitals participating in the trial by running the experiment based on the protocol set by the initiator and using their own data.
- Ethical Committee: The regulatory body responsible for approving the trial protocol.

## Members:
* member A (Nicolo' Bossi, 10710040) 
* member B (Alessandro Assini, 10726342)
* member C (Alessio Bezzi, 10710931)

## Choreographed process

### Description
The initiator hospital starts the process by sending participation requests to potential collaborator hospitals.
The initiator waits for responses. If no response is received within seven days, the hospital is assumed to have declined participation.
After seven days or once all responses are collected, the initiator checks if at least five hospitals have confirmed participation.
If fewer than five hospitals have accepted, the initiator seeks additional collaborators. If at least five hospitals confirm, the initiator sends instructions to the accepted collaborators.
The collaborators conduct the trial and submit results to the initiator.
If results are not received within seven days, the initiator sends a request for results, prompting collaborators to respond.
Once the initiator gathers all results, they are analyzed and compared. If discrepancies arise between individual results and overall trends, the initiator requests explanations from the collaborators.
The initiator updates all collaborators with the results from other hospitals. This process repeats until all results are aligned.
As the final step, the initiator prepares a publication document and requests approval from the collaborators.
If approved, the process ends. If not approved, the initiator revises the document and resubmits it for approval.

### Image

![BPMN Choreography diagram](images/choreography_model.png)


## Collaboration Diagram

![BPMN Collaborator diagram](images/collaborator_model.png)


## Petri Net



## Third party services



## Executable process

place here an image of the BPMN diagram corresponding to the executable model of the ClinicalTrial process




