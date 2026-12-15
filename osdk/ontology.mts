import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7490 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEngagementIntake = defineObject({
  apiName: "EngagementIntake",
  displayName: "Engagement Intake",
  pluralDisplayName: "Engagement Intakes",
  description: "A new professional-services engagement request submitted by a party seeking technical or scientific services under ISIC 7490.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceCategory: str(),
    jurisdictionCode: str(),
    submittedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction professional-services regulatory assessment determining whether the requested activity is permitted and under what conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentResult: str(),
    riskScore: dbl(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCredentialRecord = defineObject({
  apiName: "CredentialRecord",
  displayName: "Credential Record",
  pluralDisplayName: "Credential Records",
  description: "A professional credential or license held by an operator performing services under this engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    credentialType: str(),
    issuingAuthority: str(),
    expiryDate: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChainOfTitleRecord = defineObject({
  apiName: "ChainOfTitleRecord",
  displayName: "Chain of Title Record",
  pluralDisplayName: "Chain of Title Records",
  description: "Screening record establishing the provenance and ownership chain for intellectual property or deliverables associated with the engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titleHolderName: str(),
    transferCount: int(),
    screeningCompletedAt: ts(),
    hasEncumbrance: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliverableAttestation = defineObject({
  apiName: "DeliverableAttestation",
  displayName: "Deliverable Attestation",
  pluralDisplayName: "Deliverable Attestations",
  description: "Issued attestation certifying that a professional deliverable meets the required standards and regulatory conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deliverableDescription: str(),
    attestationLevel: str(),
    issuedAt: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "Profile of a licensed professional operator authorized to perform services under ISIC 7490 engagements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseNumber: str(),
    yearsOfPractice: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementHasAssessment = defineLink({
  apiName: "engagementHasAssessment",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementHasCredential = defineLink({
  apiName: "engagementHasCredential",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "credentials",
      displayName: "credentials",
      pluralDisplayName: "credentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCredentialRecord,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementHasTitleRecord = defineLink({
  apiName: "engagementHasTitleRecord",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "titleRecords",
      displayName: "titleRecords",
      pluralDisplayName: "titleRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainOfTitleRecord,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementHasAttestation = defineLink({
  apiName: "engagementHasAttestation",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliverableAttestation,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHoldsCredential = defineLink({
  apiName: "operatorHoldsCredential",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "credentials",
      displayName: "credentials",
      pluralDisplayName: "credentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCredentialRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitEngagementIntake = defineCreateObjectAction({
  objectType: objEngagementIntake,
  apiName: "submit-engagement-intake",
  displayName: "Submit Engagement Intake",
  description: "Creates a new engagement intake record for a professional-services request under ISIC 7490.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceCategory: reqStr(),
    jurisdictionCode: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "conduct-regulatory-assessment",
  displayName: "Conduct Regulatory Assessment",
  description: "Initiates or completes a per-jurisdiction regulatory assessment for an engagement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentResult: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyProfessionalCredential = defineCreateObjectAction({
  objectType: objCredentialRecord,
  apiName: "verify-professional-credential",
  displayName: "Verify Professional Credential",
  description: "Triggers verification of a professional credential against the issuing authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    credentialType: reqStr(),
    issuingAuthority: reqStr(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenChainOfTitle = defineCreateObjectAction({
  objectType: objChainOfTitleRecord,
  apiName: "screen-chain-of-title",
  displayName: "Screen Chain of Title",
  description: "Initiates chain-of-title screening for intellectual property or deliverables in an engagement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titleHolderName: reqStr(),
    transferCount: reqInt(),
    screeningCompletedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueDeliverableAttestation = defineCreateObjectAction({
  objectType: objDeliverableAttestation,
  apiName: "issue-deliverable-attestation",
  displayName: "Issue Deliverable Attestation",
  description: "Issues a formal attestation certifying a professional deliverable meets required standards.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deliverableDescription: reqStr(),
    attestationLevel: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorProfile = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "register-operator-profile",
  displayName: "Register Operator Profile",
  description: "Registers a new licensed professional operator in the system for ISIC 7490 service delivery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    licenseNumber: reqStr(),
    yearsOfPractice: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
