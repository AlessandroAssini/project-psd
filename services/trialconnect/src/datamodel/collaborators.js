var collaborators = [
        {
            "lab_id": "multimed-001",
            "lab_name": "Comprehensive Medical Research Center",
            "institution": "Mayo Clinic",
            "disease_specialties": ["Cardiology", "Neurology", "Endocrinology"],
            "location": "Rochester, MN",
            "contact_email": "research@mayo.edu",
            "certifications": ["CLIA", "CAP", "ISO15189", "JCI"],
            "endpoint": "https://collaborator-api.example.invalid:9091/v1"
        },
        {
            "lab_id": "brain-heart-002",
            "lab_name": "Neurological & Cardiovascular Institute",
            "institution": "Johns Hopkins University",
            "disease_specialties": ["Neurology", "Cardiology", "Genetics"],
            "location": "Baltimore, MD",
            "contact_email": "neuro.cardio@jhu.edu",
            "certifications": ["CAP", "CLIA", "AABB"],
            "endpoint": "https://collaborator-api.example.invalid:9092/v1"
        },
        {
            "lab_id": "onco-gen-003",
            "lab_name": "Cancer Genomics Laboratory",
            "institution": "Memorial Sloan Kettering",
            "disease_specialties": ["Oncology", "Genetics"],
            "location": "New York, NY",
            "contact_email": "oncogenomics@mskcc.org",
            "certifications": ["CLIA", "CAP", "GMP"],
            "endpoint": "https://collaborator-api.example.invalid:9093/v1"
        },
        {
            "lab_id": "infec-psych-004",
            "lab_name": "Infectious Disease & Mental Health Research Hub",
            "institution": "Harvard Medical School",
            "disease_specialties": ["Infectious Diseases", "Psychiatry", "Neurology"],
            "location": "Boston, MA",
            "contact_email": "infectpsych@hms.harvard.edu",
            "certifications": ["BSL-3", "CAP", "ISO15189"],
            "endpoint": "https://collaborator-api.example.invalid:9094/v1"
        },
        {
            "lab_id": "endo-meta-005",
            "lab_name": "Endocrine & Metabolic Disorders Center",
            "institution": "Stanford University",
            "disease_specialties": ["Endocrinology", "Genetics"],
            "location": "Stanford, CA",
            "contact_email": "endocrine@stanford.edu",
            "certifications": ["CLIA", "CAP", "ISO13485"],
            "endpoint": "https://collaborator-api.example.invalid:9095/v1"
        },
        {
            "lab_id": "cardio-spec-006",
            "lab_name": "Specialized Cardiology Research Unit",
            "institution": "Cleveland Clinic",
            "disease_specialties": ["Cardiology"],
            "location": "Cleveland, OH",
            "contact_email": "cardio.research@ccf.org",
            "certifications": ["CLIA", "CAP"],
            "endpoint": "https://collaborator-api.example.invalid:9096/v1"
        },
        {
            "lab_id": "neuro-onco-007",
            "lab_name": "Neuro-Oncology Research Institute",
            "institution": "MD Anderson Cancer Center",
            "disease_specialties": ["Neurology", "Oncology"],
            "location": "Houston, TX",
            "contact_email": "neuro.onco@mdanderson.org",
            "certifications": ["CLIA", "CAP", "NCI"],
            "endpoint": "https://collaborator-api.example.invalid:9097/v1"
        },
        {
            "lab_id": "psych-gen-008",
            "lab_name": "Psychiatric Genetics Laboratory",
            "institution": "UCLA",
            "disease_specialties": ["Psychiatry", "Genetics"],
            "location": "Los Angeles, CA",
            "contact_email": "psychgen@mednet.ucla.edu",
            "certifications": ["CAP", "CLIA"],
            "endpoint": "https://collaborator-api.example.invalid:9098/v1"
        },
        {
            "lab_id": "infec-pure-009",
            "lab_name": "Emerging Pathogens Research Lab",
            "institution": "University of Florida",
            "disease_specialties": ["Infectious Diseases"],
            "location": "Gainesville, FL",
            "contact_email": "pathogens@ufl.edu",
            "certifications": ["BSL-4", "ISO15189"],
            "endpoint": "https://collaborator-api.example.invalid:9099/v1"
        },
        {
            "lab_id": "multi-spec-010",
            "lab_name": "Integrated Disease Research Center",
            "institution": "University of Pennsylvania",
            "disease_specialties": ["Neurology", "Infectious Diseases", "Genetics"],
            "location": "Philadelphia, PA",
            "contact_email": "integrated.research@upenn.edu",
            "certifications": ["CLIA", "CAP", "ISO15189", "BSL-3"],
            "endpoint": "https://collaborator-api.example.invalid:9100/v1"
        },
        {
            "lab_id": "endo-cardio-011",
            "lab_name": "Diabetes & Heart Disease Research Unit",
            "institution": "Joslin Diabetes Center",
            "disease_specialties": ["Endocrinology", "Cardiology"],
            "location": "Boston, MA",
            "contact_email": "diabetes.heart@joslin.harvard.edu",
            "certifications": ["CLIA", "CAP"],
            "endpoint": "https://collaborator-api.example.invalid:9101/v1"
        },
        {
            "lab_id": "psych-mono-012",
            "lab_name": "Clinical Psychiatry Research Center",
            "institution": "Mount Sinai Health System",
            "disease_specialties": ["Psychiatry"],
            "location": "New York, NY",
            "contact_email": "psychiatry.research@mountsinai.org",
            "certifications": ["CAP", "CLIA"],
            "endpoint": "https://collaborator-api.example.invalid:9102/v1"
        },
        {
            "lab_id": "gene-wide-013",
            "lab_name": "Broad Genomics Institute",
            "institution": "Broad Institute",
            "disease_specialties": ["Genetics", "Oncology", "Neurology", "Psychiatry"],
            "location": "Cambridge, MA",
            "contact_email": "genomics@broadinstitute.org",
            "certifications": ["CLIA", "CAP", "ISO17025"],
            "endpoint": "https://collaborator-api.example.invalid:9103/v1"
        },
        {
            "lab_id": "infec-endo-014",
            "lab_name": "Infectious Endocrine Disorders Lab",
            "institution": "Emory University",
            "disease_specialties": ["Infectious Diseases", "Endocrinology"],
            "location": "Atlanta, GA",
            "contact_email": "infect.endo@emory.edu",
            "certifications": ["BSL-3", "CLIA", "CAP"],
            "endpoint": "https://collaborator-api.example.invalid:9104/v1"
        },
        {
            "lab_id": "super-multi-015",
            "lab_name": "Universal Medical Research Consortium",
            "institution": "Washington University",
            "disease_specialties": ["Oncology", "Cardiology", "Neurology", "Genetics", "Endocrinology", "Infectious Diseases", "Psychiatry"],
            "location": "St. Louis, MO",
            "contact_email": "universal.research@wustl.edu",
            "certifications": ["CLIA", "CAP", "ISO15189", "BSL-4", "GMP", "JCI"],
            "endpoint": "https://collaborator-api.example.invalid:9105/v1"
        }
    ]

module.exports.collaborators = collaborators;
