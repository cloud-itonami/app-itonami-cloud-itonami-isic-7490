import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenChainOfTitle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    hasEncumbrance: {
      displayName: 'HasEncumbrance';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningCompletedAt: {
      displayName: 'ScreeningCompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    titleHolderName: {
      displayName: 'TitleHolderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transferCount: {
      displayName: 'TransferCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Initiates chain-of-title screening for intellectual property or deliverables in an engagement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasEncumbrance?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningCompletedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly titleHolderName: ActionParam.PrimitiveType<'string'>;

    readonly transferCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates chain-of-title screening for intellectual property or deliverables in an engagement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenChainOfTitle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenChainOfTitle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates chain-of-title screening for intellectual property or deliverables in an engagement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasEncumbrance]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningCompletedAt
 * @param {ActionParam.PrimitiveType<"string">} titleHolderName
 * @param {ActionParam.PrimitiveType<"integer">} transferCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenChainOfTitle extends ActionDefinition<screenChainOfTitle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenChainOfTitle';
    description: 'Initiates chain-of-title screening for intellectual property or deliverables in an engagement.';
    displayName: 'Screen Chain of Title';
    modifiedEntities: {
      ChainOfTitleRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: screenChainOfTitle.ParamsDefinition;
    rid: 'ri.action.screen-chain-of-title';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-chain-of-title';

    signatures: screenChainOfTitle.Signatures;
  };
  apiName: 'screenChainOfTitle';
  type: 'action';
  unsanitizedApiName: 'screen-chain-of-title';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenChainOfTitle: screenChainOfTitle = {
  apiName: 'screenChainOfTitle',
  type: 'action',
  unsanitizedApiName: 'screen-chain-of-title',
  osdkMetadata: $osdkMetadata,
};
