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

export namespace WaterwaySegment {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lengthKm'
    | 'lockCount'
    | 'maxDraftMeters'
    | 'navigationStatus'
    | 'segmentId'
    | 'segmentName'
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
     *   display name: 'LengthKm'
     */
    readonly lengthKm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LockCount'
     */
    readonly lockCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxDraftMeters'
     */
    readonly maxDraftMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NavigationStatus'
     */
    readonly navigationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SegmentId'
     */
    readonly segmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SegmentName'
     */
    readonly segmentName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<WaterwaySegment, WaterwaySegment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaterwaySegment.Props = keyof WaterwaySegment.Props,
  > = $Osdk.Instance<WaterwaySegment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaterwaySegment.Props = keyof WaterwaySegment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WaterwaySegment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WaterwaySegment';
  primaryKeyApiName: 'segmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WaterwaySegment.ObjectSet;
    props: WaterwaySegment.Props;
    linksType: WaterwaySegment.Links;
    strictProps: WaterwaySegment.StrictProps;
    requiredProps: 'segmentId';
    apiName: 'WaterwaySegment';
    description: 'A defined stretch of river, canal, or lock system used for inland freight routing and scheduling.';
    displayName: 'Waterway Segment';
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
    primaryKeyApiName: 'segmentId';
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
       *   display name: 'LengthKm'
       */
      lengthKm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LockCount'
       */
      lockCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxDraftMeters'
       */
      maxDraftMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NavigationStatus'
       */
      navigationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SegmentId'
       */
      segmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SegmentName'
       */
      segmentName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.WaterwaySegment';
    status: 'ACTIVE';
    titleProperty: 'segmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const WaterwaySegment = {
  type: 'object',
  apiName: 'WaterwaySegment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'segmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WaterwaySegment',
  },
} satisfies WaterwaySegment & { internalDoNotUseMetadata: { rid: string } } as WaterwaySegment;
