import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateWindSwayEnvelope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    gustThresholdKph: {
      displayName: 'GustThresholdKph';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isWithinEnvelope: {
      displayName: 'IsWithinEnvelope';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxSwayAngleDegrees: {
      displayName: 'MaxSwayAngleDegrees';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    maxWindSpeedMps: {
      displayName: 'MaxWindSpeedMps';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Evaluate current wind and sway conditions against the safe operating envelope for cradle operations.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gustThresholdKph: ActionParam.PrimitiveType<'double'>;

    readonly isWithinEnvelope?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxSwayAngleDegrees: ActionParam.PrimitiveType<'double'>;

    readonly maxWindSpeedMps: ActionParam.PrimitiveType<'double'>;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate current wind and sway conditions against the safe operating envelope for cradle operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateWindSwayEnvelope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateWindSwayEnvelope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate current wind and sway conditions against the safe operating envelope for cradle operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} gustThresholdKph
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinEnvelope]
 * @param {ActionParam.PrimitiveType<"double">} maxSwayAngleDegrees
 * @param {ActionParam.PrimitiveType<"double">} maxWindSpeedMps
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateWindSwayEnvelope extends ActionDefinition<evaluateWindSwayEnvelope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateWindSwayEnvelope';
    description: 'Evaluate current wind and sway conditions against the safe operating envelope for cradle operations.';
    displayName: 'Evaluate Wind/Sway Envelope';
    modifiedEntities: {
      WindEnvelope: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateWindSwayEnvelope.ParamsDefinition;
    rid: 'ri.action.evaluate-wind-sway-envelope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-wind-sway-envelope';

    signatures: evaluateWindSwayEnvelope.Signatures;
  };
  apiName: 'evaluateWindSwayEnvelope';
  type: 'action';
  unsanitizedApiName: 'evaluate-wind-sway-envelope';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateWindSwayEnvelope: evaluateWindSwayEnvelope = {
  apiName: 'evaluateWindSwayEnvelope',
  type: 'action',
  unsanitizedApiName: 'evaluate-wind-sway-envelope',
  osdkMetadata: $osdkMetadata,
};
