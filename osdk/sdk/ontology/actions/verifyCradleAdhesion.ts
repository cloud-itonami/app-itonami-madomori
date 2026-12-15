import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCradleAdhesion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adhesionForceN: {
      displayName: 'AdhesionForceN';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isAdhered: {
      displayName: 'IsAdhered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCheck: {
      displayName: 'LastCheck';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    slipThresholdN: {
      displayName: 'SlipThresholdN';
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
    vacuumPressurePa: {
      displayName: 'VacuumPressurePa';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run adhesion verification check and update vacuum and force readings.
   */
  export interface Params {
    readonly adhesionForceN: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAdhered: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCheck?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly slipThresholdN?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly vacuumPressurePa: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run adhesion verification check and update vacuum and force readings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCradleAdhesion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCradleAdhesion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run adhesion verification check and update vacuum and force readings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} adhesionForceN
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAdhered
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCheck]
 * @param {ActionParam.PrimitiveType<"double">} [slipThresholdN]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} vacuumPressurePa
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyCradleAdhesion extends ActionDefinition<verifyCradleAdhesion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCradleAdhesion';
    description: 'Run adhesion verification check and update vacuum and force readings.';
    displayName: 'Verify Cradle Adhesion';
    modifiedEntities: {
      AdhesionState: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCradleAdhesion.ParamsDefinition;
    rid: 'ri.action.verify-cradle-adhesion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-cradle-adhesion';

    signatures: verifyCradleAdhesion.Signatures;
  };
  apiName: 'verifyCradleAdhesion';
  type: 'action';
  unsanitizedApiName: 'verify-cradle-adhesion';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCradleAdhesion: verifyCradleAdhesion = {
  apiName: 'verifyCradleAdhesion',
  type: 'action',
  unsanitizedApiName: 'verify-cradle-adhesion',
  osdkMetadata: $osdkMetadata,
};
