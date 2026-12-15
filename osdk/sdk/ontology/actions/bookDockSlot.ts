import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bookDockSlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dockStationId: {
      displayName: 'DockStationId';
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
    queuePosition: {
      displayName: 'QueuePosition';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    slotConfirmed: {
      displayName: 'SlotConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    slotEndTimestamp: {
      displayName: 'SlotEndTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    slotStartTimestamp: {
      displayName: 'SlotStartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Reserves a dock or lock slot for a scheduled voyage at a specified terminal, checking queue position and confirming availability.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dockStationId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly queuePosition?: ActionParam.PrimitiveType<'integer'> | null;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly slotConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly slotEndTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly slotStartTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyageId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reserves a dock or lock slot for a scheduled voyage at a specified terminal, checking queue position and confirming availability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bookDockSlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bookDockSlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reserves a dock or lock slot for a scheduled voyage at a specified terminal, checking queue position and confirming availability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dockStationId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [queuePosition]
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"boolean">} [slotConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} slotEndTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} slotStartTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [voyageId]
 */
export interface bookDockSlot extends ActionDefinition<bookDockSlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bookDockSlot';
    description: 'Reserves a dock or lock slot for a scheduled voyage at a specified terminal, checking queue position and confirming availability.';
    displayName: 'Book Dock Slot';
    modifiedEntities: {
      DockSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: bookDockSlot.ParamsDefinition;
    rid: 'ri.action.book-dock-slot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'book-dock-slot';

    signatures: bookDockSlot.Signatures;
  };
  apiName: 'bookDockSlot';
  type: 'action';
  unsanitizedApiName: 'book-dock-slot';
  osdkMetadata: typeof $osdkMetadata;
}

export const bookDockSlot: bookDockSlot = {
  apiName: 'bookDockSlot',
  type: 'action',
  unsanitizedApiName: 'book-dock-slot',
  osdkMetadata: $osdkMetadata,
};
