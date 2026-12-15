import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitKotobaDatomLog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildingName: {
      displayName: 'BuildingName';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    floorCount: {
      displayName: 'FloorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    paneColumns: {
      displayName: 'PaneColumns';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    paneRows: {
      displayName: 'PaneRows';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalPaneArea: {
      displayName: 'TotalPaneArea';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Emit EAVT Datom log entries to the Kotoba knowledge graph for provenance tracking.
   */
  export interface Params {
    readonly buildingName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly floorCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastInspection?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly paneColumns: ActionParam.PrimitiveType<'integer'>;

    readonly paneRows?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalPaneArea?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emit EAVT Datom log entries to the Kotoba knowledge graph for provenance tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitKotobaDatomLog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitKotobaDatomLog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emit EAVT Datom log entries to the Kotoba knowledge graph for provenance tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildingName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} floorCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspection]
 * @param {ActionParam.PrimitiveType<"integer">} paneColumns
 * @param {ActionParam.PrimitiveType<"integer">} [paneRows]
 * @param {ActionParam.PrimitiveType<"double">} [totalPaneArea]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitKotobaDatomLog extends ActionDefinition<emitKotobaDatomLog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitKotobaDatomLog';
    description: 'Emit EAVT Datom log entries to the Kotoba knowledge graph for provenance tracking.';
    displayName: 'Emit Kotoba Datom Log';
    modifiedEntities: {
      MadomoriFacade: {
        created: true;
        modified: false;
      };
    };
    parameters: emitKotobaDatomLog.ParamsDefinition;
    rid: 'ri.action.emit-kotoba-datom-log';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-kotoba-datom-log';

    signatures: emitKotobaDatomLog.Signatures;
  };
  apiName: 'emitKotobaDatomLog';
  type: 'action';
  unsanitizedApiName: 'emit-kotoba-datom-log';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitKotobaDatomLog: emitKotobaDatomLog = {
  apiName: 'emitKotobaDatomLog',
  type: 'action',
  unsanitizedApiName: 'emit-kotoba-datom-log',
  osdkMetadata: $osdkMetadata,
};
