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

export namespace RiverWorthinessFlag {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'flagId'
    | 'flagReason'
    | 'flagTimestamp'
    | 'governanceStatus'
    | 'reporterId'
    | 'resolved'
    | 'severityLevel'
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
     *   display name: 'FlagId'
     */
    readonly flagId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FlagReason'
     */
    readonly flagReason: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlagTimestamp'
     */
    readonly flagTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReporterId'
     */
    readonly reporterId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Resolved'
     */
    readonly resolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RiverWorthinessFlag, RiverWorthinessFlag.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RiverWorthinessFlag.Props = keyof RiverWorthinessFlag.Props,
  > = $Osdk.Instance<RiverWorthinessFlag, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RiverWorthinessFlag.Props = keyof RiverWorthinessFlag.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RiverWorthinessFlag extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RiverWorthinessFlag';
  primaryKeyApiName: 'flagId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RiverWorthinessFlag.ObjectSet;
    props: RiverWorthinessFlag.Props;
    linksType: RiverWorthinessFlag.Links;
    strictProps: RiverWorthinessFlag.StrictProps;
    requiredProps: 'flagId';
    apiName: 'RiverWorthinessFlag';
    description: 'A safety or cargo-safety concern flag raised against a voyage, vessel, or waterway segment.';
    displayName: 'River Worthiness Flag';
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
    primaryKeyApiName: 'flagId';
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
       *   display name: 'FlagId'
       */
      flagId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlagReason'
       */
      flagReason: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlagTimestamp'
       */
      flagTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReporterId'
       */
      reporterId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Resolved'
       */
      resolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.RiverWorthinessFlag';
    status: 'ACTIVE';
    titleProperty: 'flagId';
    type: 'object';
    visibility: undefined;
  };
}

export const RiverWorthinessFlag = {
  type: 'object',
  apiName: 'RiverWorthinessFlag',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'flagId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RiverWorthinessFlag',
  },
} satisfies RiverWorthinessFlag & { internalDoNotUseMetadata: { rid: string } } as RiverWorthinessFlag;
