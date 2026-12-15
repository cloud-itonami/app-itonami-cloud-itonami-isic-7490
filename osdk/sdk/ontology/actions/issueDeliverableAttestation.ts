import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueDeliverableAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationLevel: {
      displayName: 'AttestationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliverableDescription: {
      displayName: 'DeliverableDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Issues a formal attestation certifying a professional deliverable meets required standards.
   */
  export interface Params {
    readonly attestationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliverableDescription: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a formal attestation certifying a professional deliverable meets required standards.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueDeliverableAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueDeliverableAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a formal attestation certifying a professional deliverable meets required standards.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deliverableDescription
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueDeliverableAttestation extends ActionDefinition<issueDeliverableAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueDeliverableAttestation';
    description: 'Issues a formal attestation certifying a professional deliverable meets required standards.';
    displayName: 'Issue Deliverable Attestation';
    modifiedEntities: {
      DeliverableAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: issueDeliverableAttestation.ParamsDefinition;
    rid: 'ri.action.issue-deliverable-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-deliverable-attestation';

    signatures: issueDeliverableAttestation.Signatures;
  };
  apiName: 'issueDeliverableAttestation';
  type: 'action';
  unsanitizedApiName: 'issue-deliverable-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueDeliverableAttestation: issueDeliverableAttestation = {
  apiName: 'issueDeliverableAttestation',
  type: 'action',
  unsanitizedApiName: 'issue-deliverable-attestation',
  osdkMetadata: $osdkMetadata,
};
