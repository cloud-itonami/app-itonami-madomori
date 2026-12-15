import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordWaterRecovery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contaminationLevel: {
      displayName: 'ContaminationLevel';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recoveredLiters: {
      displayName: 'RecoveredLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recoveryEfficiency: {
      displayName: 'RecoveryEfficiency';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recoveryTimestamp: {
      displayName: 'RecoveryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reusedForNextCycle: {
      displayName: 'ReusedForNextCycle';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Log water recovery metrics and efficiency for a completed cleaning cycle.
   */
  export interface Params {
    readonly contaminationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recoveredLiters: ActionParam.PrimitiveType<'double'>;

    readonly recoveryEfficiency: ActionParam.PrimitiveType<'double'>;

    readonly recoveryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reusedForNextCycle?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log water recovery metrics and efficiency for a completed cleaning cycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordWaterRecovery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordWaterRecovery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log water recovery metrics and efficiency for a completed cleaning cycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contaminationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} recoveredLiters
 * @param {ActionParam.PrimitiveType<"double">} recoveryEfficiency
 * @param {ActionParam.PrimitiveType<"timestamp">} [recoveryTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [reusedForNextCycle]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordWaterRecovery extends ActionDefinition<recordWaterRecovery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordWaterRecovery';
    description: 'Log water recovery metrics and efficiency for a completed cleaning cycle.';
    displayName: 'Record Water Recovery';
    modifiedEntities: {
      WaterRecoveryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordWaterRecovery.ParamsDefinition;
    rid: 'ri.action.record-water-recovery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-water-recovery';

    signatures: recordWaterRecovery.Signatures;
  };
  apiName: 'recordWaterRecovery';
  type: 'action';
  unsanitizedApiName: 'record-water-recovery';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordWaterRecovery: recordWaterRecovery = {
  apiName: 'recordWaterRecovery',
  type: 'action',
  unsanitizedApiName: 'record-water-recovery',
  osdkMetadata: $osdkMetadata,
};
