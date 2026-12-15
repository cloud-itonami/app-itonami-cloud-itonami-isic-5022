import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeVesselMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completionTimestamp: {
      displayName: 'CompletionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contractorId: {
      displayName: 'ContractorId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedCostEur: {
      displayName: 'EstimatedCostEur';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    maintenanceId: {
      displayName: 'MaintenanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maintenanceType: {
      displayName: 'MaintenanceType';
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
    vesselId: {
      displayName: 'VesselId';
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
   * Marks a maintenance work order as completed, recording the completion timestamp and actual cost against the estimate.
   */
  export interface Params {
    readonly completionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contractorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedCostEur?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maintenanceId: ActionParam.PrimitiveType<'string'>;

    readonly maintenanceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselId: ActionParam.PrimitiveType<'string'>;

    readonly voyageId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a maintenance work order as completed, recording the completion timestamp and actual cost against the estimate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeVesselMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeVesselMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a maintenance work order as completed, recording the completion timestamp and actual cost against the estimate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} contractorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedCostEur]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} maintenanceId
 * @param {ActionParam.PrimitiveType<"string">} maintenanceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselId
 * @param {ActionParam.PrimitiveType<"string">} [voyageId]
 */
export interface completeVesselMaintenance extends ActionDefinition<completeVesselMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeVesselMaintenance';
    description: 'Marks a maintenance work order as completed, recording the completion timestamp and actual cost against the estimate.';
    displayName: 'Complete Vessel Maintenance';
    modifiedEntities: {
      VesselMaintenanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeVesselMaintenance.ParamsDefinition;
    rid: 'ri.action.complete-vessel-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-vessel-maintenance';

    signatures: completeVesselMaintenance.Signatures;
  };
  apiName: 'completeVesselMaintenance';
  type: 'action';
  unsanitizedApiName: 'complete-vessel-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeVesselMaintenance: completeVesselMaintenance = {
  apiName: 'completeVesselMaintenance',
  type: 'action',
  unsanitizedApiName: 'complete-vessel-maintenance',
  osdkMetadata: $osdkMetadata,
};
