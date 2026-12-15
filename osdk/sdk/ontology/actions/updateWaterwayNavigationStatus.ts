import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateWaterwayNavigationStatus {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lengthKm: {
      displayName: 'LengthKm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lockCount: {
      displayName: 'LockCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    maxDraftMeters: {
      displayName: 'MaxDraftMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    navigationStatus: {
      displayName: 'NavigationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    segmentId: {
      displayName: 'SegmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    segmentName: {
      displayName: 'SegmentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Changes the navigability status of a waterway segment to open, restricted, or closed based on hydrological or operational conditions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lengthKm: ActionParam.PrimitiveType<'double'>;

    readonly lockCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly maxDraftMeters: ActionParam.PrimitiveType<'double'>;

    readonly navigationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly segmentId: ActionParam.PrimitiveType<'string'>;

    readonly segmentName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyageId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Changes the navigability status of a waterway segment to open, restricted, or closed based on hydrological or operational conditions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateWaterwayNavigationStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateWaterwayNavigationStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Changes the navigability status of a waterway segment to open, restricted, or closed based on hydrological or operational conditions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} lengthKm
 * @param {ActionParam.PrimitiveType<"integer">} [lockCount]
 * @param {ActionParam.PrimitiveType<"double">} maxDraftMeters
 * @param {ActionParam.PrimitiveType<"string">} [navigationStatus]
 * @param {ActionParam.PrimitiveType<"string">} segmentId
 * @param {ActionParam.PrimitiveType<"string">} segmentName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [voyageId]
 */
export interface updateWaterwayNavigationStatus extends ActionDefinition<updateWaterwayNavigationStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateWaterwayNavigationStatus';
    description: 'Changes the navigability status of a waterway segment to open, restricted, or closed based on hydrological or operational conditions.';
    displayName: 'Update Waterway Navigation Status';
    modifiedEntities: {
      WaterwaySegment: {
        created: true;
        modified: false;
      };
    };
    parameters: updateWaterwayNavigationStatus.ParamsDefinition;
    rid: 'ri.action.update-waterway-navigation-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-waterway-navigation-status';

    signatures: updateWaterwayNavigationStatus.Signatures;
  };
  apiName: 'updateWaterwayNavigationStatus';
  type: 'action';
  unsanitizedApiName: 'update-waterway-navigation-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateWaterwayNavigationStatus: updateWaterwayNavigationStatus = {
  apiName: 'updateWaterwayNavigationStatus',
  type: 'action',
  unsanitizedApiName: 'update-waterway-navigation-status',
  osdkMetadata: $osdkMetadata,
};
