import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BargeVoyage } from './BargeVoyage.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DockSchedule {
  export type PropertyKeys =
    | 'createdAt'
    | 'dockStationId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'queuePosition'
    | 'scheduleId'
    | 'slotConfirmed'
    | 'slotEndTimestamp'
    | 'slotStartTimestamp'
    | 'updatedAt'
    | 'validationDigest'
    | 'voyageId';

  export interface Links {
    readonly voyages: $SingleLinkAccessor<BargeVoyage>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DockStationId'
     */
    readonly dockStationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QueuePosition'
     */
    readonly queuePosition: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleId'
     */
    readonly scheduleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SlotConfirmed'
     */
    readonly slotConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SlotEndTimestamp'
     */
    readonly slotEndTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SlotStartTimestamp'
     */
    readonly slotStartTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoyageId'
     */
    readonly voyageId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DockSchedule, DockSchedule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DockSchedule.Props = keyof DockSchedule.Props,
  > = $Osdk.Instance<DockSchedule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DockSchedule.Props = keyof DockSchedule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DockSchedule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DockSchedule';
  primaryKeyApiName: 'scheduleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DockSchedule.ObjectSet;
    props: DockSchedule.Props;
    linksType: DockSchedule.Links;
    strictProps: DockSchedule.StrictProps;
    requiredProps: 'scheduleId';
    apiName: 'DockSchedule';
    description: 'A scheduled dock or lock slot allocation for a barge or towboat at a waterway terminal or lock station.';
    displayName: 'Dock Schedule';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      voyages: $ObjectMetadata.Link<BargeVoyage, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'scheduleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DockStationId'
       */
      dockStationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QueuePosition'
       */
      queuePosition: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleId'
       */
      scheduleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlotConfirmed'
       */
      slotConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlotEndTimestamp'
       */
      slotEndTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlotStartTimestamp'
       */
      slotStartTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoyageId'
       */
      voyageId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DockSchedule';
    status: 'ACTIVE';
    titleProperty: 'scheduleId';
    type: 'object';
    visibility: undefined;
  };
}

export const DockSchedule = {
  type: 'object',
  apiName: 'DockSchedule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scheduleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DockSchedule',
  },
} satisfies DockSchedule & { internalDoNotUseMetadata: { rid: string } } as DockSchedule;
