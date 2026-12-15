import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CleaningCrew } from './CleaningCrew.js';
import type { BuildingSite } from './BuildingSite.js';
import type { FloorCareRobot } from './FloorCareRobot.js';
import type { ChemicalSupplyRecord } from './ChemicalSupplyRecord.js';
import type { ComplianceAuditEntry } from './ComplianceAuditEntry.js';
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

export namespace CleaningServiceOrder {
  export type PropertyKeys =
    | 'buildingName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'orderCode'
    | 'scheduledEnd'
    | 'scheduledStart'
    | 'serviceScope'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedOrders: CleaningCrew.ObjectSet;
    readonly auditedOrders: $SingleLinkAccessor<ComplianceAuditEntry>;
    readonly deployedOrders: $SingleLinkAccessor<FloorCareRobot>;
    readonly siteOrders: BuildingSite.ObjectSet;
    readonly usedInOrders: $SingleLinkAccessor<ChemicalSupplyRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BuildingName'
     */
    readonly buildingName: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'OrderCode'
     */
    readonly orderCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledEnd'
     */
    readonly scheduledEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledStart'
     */
    readonly scheduledStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceScope'
     */
    readonly serviceScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CleaningServiceOrder, CleaningServiceOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CleaningServiceOrder.Props = keyof CleaningServiceOrder.Props,
  > = $Osdk.Instance<CleaningServiceOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CleaningServiceOrder.Props = keyof CleaningServiceOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CleaningServiceOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CleaningServiceOrder';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CleaningServiceOrder.ObjectSet;
    props: CleaningServiceOrder.Props;
    linksType: CleaningServiceOrder.Links;
    strictProps: CleaningServiceOrder.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CleaningServiceOrder';
    description: 'A janitorial or floor-care service request for a building, scoped to ISIC 8121 activities such as vacuuming, mopping, floor scrubbing, and restroom cleaning.';
    displayName: 'Cleaning Service Order';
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
      assignedOrders: $ObjectMetadata.Link<CleaningCrew, true>;
      auditedOrders: $ObjectMetadata.Link<ComplianceAuditEntry, false>;
      deployedOrders: $ObjectMetadata.Link<FloorCareRobot, false>;
      siteOrders: $ObjectMetadata.Link<BuildingSite, true>;
      usedInOrders: $ObjectMetadata.Link<ChemicalSupplyRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BuildingName'
       */
      buildingName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'OrderCode'
       */
      orderCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledEnd'
       */
      scheduledEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledStart'
       */
      scheduledStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceScope'
       */
      serviceScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.CleaningServiceOrder';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CleaningServiceOrder = {
  type: 'object',
  apiName: 'CleaningServiceOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CleaningServiceOrder',
  },
} satisfies CleaningServiceOrder & { internalDoNotUseMetadata: { rid: string } } as CleaningServiceOrder;
