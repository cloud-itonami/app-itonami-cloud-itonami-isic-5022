import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CargoManifest } from './CargoManifest.js';
import type { DockSchedule } from './DockSchedule.js';
import type { VesselMaintenanceRecord } from './VesselMaintenanceRecord.js';
import type { RiverWorthinessFlag } from './RiverWorthinessFlag.js';
import type { WaterwaySegment } from './WaterwaySegment.js';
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

export namespace BargeVoyage {
  export type PropertyKeys =
    | 'arrivalTimestamp'
    | 'cargoWeightTonnes'
    | 'createdAt'
    | 'departureTimestamp'
    | 'destinationWaterway'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'originWaterway'
    | 'updatedAt'
    | 'validationDigest'
    | 'voyageId'
    | 'voyageStatus';

  export interface Links {
    readonly dockSchedules: DockSchedule.ObjectSet;
    readonly maintenanceRecords: VesselMaintenanceRecord.ObjectSet;
    readonly manifests: CargoManifest.ObjectSet;
    readonly safetyFlags: RiverWorthinessFlag.ObjectSet;
    readonly waterwaySegments: WaterwaySegment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArrivalTimestamp'
     */
    readonly arrivalTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CargoWeightTonnes'
     */
    readonly cargoWeightTonnes: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepartureTimestamp'
     */
    readonly departureTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationWaterway'
     */
    readonly destinationWaterway: $PropType['string'] | undefined;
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
     *   display name: 'OriginWaterway'
     */
    readonly originWaterway: $PropType['string'] | undefined;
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
    readonly voyageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VoyageStatus'
     */
    readonly voyageStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BargeVoyage, BargeVoyage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BargeVoyage.Props = keyof BargeVoyage.Props,
  > = $Osdk.Instance<BargeVoyage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BargeVoyage.Props = keyof BargeVoyage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BargeVoyage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BargeVoyage';
  primaryKeyApiName: 'voyageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BargeVoyage.ObjectSet;
    props: BargeVoyage.Props;
    linksType: BargeVoyage.Links;
    strictProps: BargeVoyage.StrictProps;
    requiredProps: 'voyageId';
    apiName: 'BargeVoyage';
    description: 'A scheduled or completed inland-waterway freight voyage operated by a barge or towboat along a river or canal route.';
    displayName: 'Barge Voyage';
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
      dockSchedules: $ObjectMetadata.Link<DockSchedule, true>;
      maintenanceRecords: $ObjectMetadata.Link<VesselMaintenanceRecord, true>;
      manifests: $ObjectMetadata.Link<CargoManifest, true>;
      safetyFlags: $ObjectMetadata.Link<RiverWorthinessFlag, true>;
      waterwaySegments: $ObjectMetadata.Link<WaterwaySegment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'voyageId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArrivalTimestamp'
       */
      arrivalTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CargoWeightTonnes'
       */
      cargoWeightTonnes: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepartureTimestamp'
       */
      departureTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationWaterway'
       */
      destinationWaterway: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OriginWaterway'
       */
      originWaterway: $PropertyDef<'string', 'nullable', 'single'>;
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
      voyageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoyageStatus'
       */
      voyageStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BargeVoyage';
    status: 'ACTIVE';
    titleProperty: 'voyageId';
    type: 'object';
    visibility: undefined;
  };
}

export const BargeVoyage = {
  type: 'object',
  apiName: 'BargeVoyage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'voyageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BargeVoyage',
  },
} satisfies BargeVoyage & { internalDoNotUseMetadata: { rid: string } } as BargeVoyage;
