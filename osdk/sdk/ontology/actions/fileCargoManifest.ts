import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileCargoManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commodityCode: {
      displayName: 'CommodityCode';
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
    handlingInstructions: {
      displayName: 'HandlingInstructions';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    hazardousMaterialFlag: {
      displayName: 'HazardousMaterialFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestTimestamp: {
      displayName: 'ManifestTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalWeightTonnes: {
      displayName: 'TotalWeightTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates or updates a cargo manifest record associated with a barge voyage, validating commodity codes and hazardous-material declarations.
   */
  export interface Params {
    readonly commodityCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handlingInstructions?: ActionParam.PrimitiveType<'string'> | null;

    readonly hazardousMaterialFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly manifestTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalWeightTonnes: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyageId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a cargo manifest record associated with a barge voyage, validating commodity codes and hazardous-material declarations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileCargoManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileCargoManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a cargo manifest record associated with a barge voyage, validating commodity codes and hazardous-material declarations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commodityCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [handlingInstructions]
 * @param {ActionParam.PrimitiveType<"boolean">} hazardousMaterialFlag
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [manifestTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} totalWeightTonnes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [voyageId]
 */
export interface fileCargoManifest extends ActionDefinition<fileCargoManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileCargoManifest';
    description: 'Creates or updates a cargo manifest record associated with a barge voyage, validating commodity codes and hazardous-material declarations.';
    displayName: 'File Cargo Manifest';
    modifiedEntities: {
      CargoManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: fileCargoManifest.ParamsDefinition;
    rid: 'ri.action.file-cargo-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-cargo-manifest';

    signatures: fileCargoManifest.Signatures;
  };
  apiName: 'fileCargoManifest';
  type: 'action';
  unsanitizedApiName: 'file-cargo-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileCargoManifest: fileCargoManifest = {
  apiName: 'fileCargoManifest',
  type: 'action',
  unsanitizedApiName: 'file-cargo-manifest',
  osdkMetadata: $osdkMetadata,
};
