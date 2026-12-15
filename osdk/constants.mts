export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7490" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-749-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.professionaltechnicalservices" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7490" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 7490 Professional Services Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for other professional, scientific and technical activities (ISIC Rev.5 7490) covering engagement intake, regulatory assessment, credential screening, and deliverable issuance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/professional-technical-services-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngagementIntake": "entityId",
  "RegulatoryAssessment": "entityId",
  "CredentialRecord": "entityId",
  "ChainOfTitleRecord": "entityId",
  "DeliverableAttestation": "entityId",
  "OperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-engagement-intake": {
    "objectType": "EngagementIntake",
    "primaryKey": "entityId"
  },
  "conduct-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "verify-professional-credential": {
    "objectType": "CredentialRecord",
    "primaryKey": "entityId"
  },
  "screen-chain-of-title": {
    "objectType": "ChainOfTitleRecord",
    "primaryKey": "entityId"
  },
  "issue-deliverable-attestation": {
    "objectType": "DeliverableAttestation",
    "primaryKey": "entityId"
  },
  "register-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
