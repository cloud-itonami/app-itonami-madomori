import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MadomoriFacade } from './MadomoriFacade.js';
import type { AdhesionState } from './AdhesionState.js';
import type { SocialPostDispatch } from './SocialPostDispatch.js';
import type { WaterRecoveryRecord } from './WaterRecoveryRecord.js';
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

export namespace CoveragePath {
  export type PropertyKeys =
    | 'agentBudgetMinutes'
    | 'coverageRatio'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'pathLengthMeters'
    | 'updatedAt'
    | 'validationDigest'
    | 'waterBudgetLiters';

  export interface Links {
    readonly adhesionStates: AdhesionState.ObjectSet;
    readonly parentFacade: $SingleLinkAccessor<MadomoriFacade>;
    readonly socialPosts: SocialPostDispatch.ObjectSet;
    readonly waterRecoveryRecords: WaterRecoveryRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgentBudgetMinutes'
     */
    readonly agentBudgetMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoverageRatio'
     */
    readonly coverageRatio: $PropType['double'] | undefined;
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
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PathLengthMeters'
     */
    readonly pathLengthMeters: $PropType['double'] | undefined;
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
     *   display name: 'WaterBudgetLiters'
     */
    readonly waterBudgetLiters: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CoveragePath, CoveragePath.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoveragePath.Props = keyof CoveragePath.Props,
  > = $Osdk.Instance<CoveragePath, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoveragePath.Props = keyof CoveragePath.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CoveragePath extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CoveragePath';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoveragePath.ObjectSet;
    props: CoveragePath.Props;
    linksType: CoveragePath.Links;
    strictProps: CoveragePath.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CoveragePath';
    description: 'A boustrophedon S-shape path over the pane grid with per-pane water and agent budget.';
    displayName: 'Coverage Path';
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
      adhesionStates: $ObjectMetadata.Link<AdhesionState, true>;
      parentFacade: $ObjectMetadata.Link<MadomoriFacade, false>;
      socialPosts: $ObjectMetadata.Link<SocialPostDispatch, true>;
      waterRecoveryRecords: $ObjectMetadata.Link<WaterRecoveryRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgentBudgetMinutes'
       */
      agentBudgetMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoverageRatio'
       */
      coverageRatio: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PathLengthMeters'
       */
      pathLengthMeters: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'WaterBudgetLiters'
       */
      waterBudgetLiters: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.CoveragePath';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CoveragePath = {
  type: 'object',
  apiName: 'CoveragePath',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoveragePath',
  },
} satisfies CoveragePath & { internalDoNotUseMetadata: { rid: string } } as CoveragePath;
