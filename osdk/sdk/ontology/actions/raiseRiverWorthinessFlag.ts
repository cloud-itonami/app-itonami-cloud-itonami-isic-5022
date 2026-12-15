import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace raiseRiverWorthinessFlag {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flagId: {
      displayName: 'FlagId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flagReason: {
      displayName: 'FlagReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flagTimestamp: {
      displayName: 'FlagTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reporterId: {
      displayName: 'ReporterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
    voyageId: {
      displayName: 'VoyageId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Flags a safety or cargo-safety concern against a voyage or waterway segment, assigning severity and initiating review workflow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId: ActionParam.PrimitiveType<'string'>;

    readonly flagReason: ActionParam.PrimitiveType<'string'>;

    readonly flagTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reporterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyageId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a safety or cargo-safety concern against a voyage or waterway segment, assigning severity and initiating review workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: raiseRiverWorthinessFlag.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<raiseRiverWorthinessFlag.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a safety or cargo-safety concern against a voyage or waterway segment, assigning severity and initiating review workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flagId
 * @param {ActionParam.PrimitiveType<"string">} flagReason
 * @param {ActionParam.PrimitiveType<"timestamp">} flagTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [reporterId]
 * @param {ActionParam.PrimitiveType<"boolean">} [resolved]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [voyageId]
 */
export interface raiseRiverWorthinessFlag extends ActionDefinition<raiseRiverWorthinessFlag.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'raiseRiverWorthinessFlag';
    description: 'Flags a safety or cargo-safety concern against a voyage or waterway segment, assigning severity and initiating review workflow.';
    displayName: 'Raise River Worthiness Flag';
    modifiedEntities: {
      RiverWorthinessFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: raiseRiverWorthinessFlag.ParamsDefinition;
    rid: 'ri.action.raise-river-worthiness-flag';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'raise-river-worthiness-flag';

    signatures: raiseRiverWorthinessFlag.Signatures;
  };
  apiName: 'raiseRiverWorthinessFlag';
  type: 'action';
  unsanitizedApiName: 'raise-river-worthiness-flag';
  osdkMetadata: typeof $osdkMetadata;
}

export const raiseRiverWorthinessFlag: raiseRiverWorthinessFlag = {
  apiName: 'raiseRiverWorthinessFlag',
  type: 'action',
  unsanitizedApiName: 'raise-river-worthiness-flag',
  osdkMetadata: $osdkMetadata,
};
