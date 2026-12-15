import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateBoustrophedonPath {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentBudgetMinutes: {
      displayName: 'AgentBudgetMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    coverageRatio: {
      displayName: 'CoverageRatio';
      multiplicity: false;
      nullable: true;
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pathLengthMeters: {
      displayName: 'PathLengthMeters';
      multiplicity: false;
      nullable: false;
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
    waterBudgetLiters: {
      displayName: 'WaterBudgetLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Generate an S-shape coverage path over the pane grid for a given façade.
   */
  export interface Params {
    readonly agentBudgetMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly coverageRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly pathLengthMeters: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waterBudgetLiters: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate an S-shape coverage path over the pane grid for a given façade.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateBoustrophedonPath.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateBoustrophedonPath.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate an S-shape coverage path over the pane grid for a given façade.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} agentBudgetMinutes
 * @param {ActionParam.PrimitiveType<"double">} [coverageRatio]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} pathLengthMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} waterBudgetLiters
 */
export interface generateBoustrophedonPath extends ActionDefinition<generateBoustrophedonPath.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateBoustrophedonPath';
    description: 'Generate an S-shape coverage path over the pane grid for a given façade.';
    displayName: 'Generate Boustrophedon Path';
    modifiedEntities: {
      CoveragePath: {
        created: true;
        modified: false;
      };
    };
    parameters: generateBoustrophedonPath.ParamsDefinition;
    rid: 'ri.action.generate-boustrophedon-path';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-boustrophedon-path';

    signatures: generateBoustrophedonPath.Signatures;
  };
  apiName: 'generateBoustrophedonPath';
  type: 'action';
  unsanitizedApiName: 'generate-boustrophedon-path';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateBoustrophedonPath: generateBoustrophedonPath = {
  apiName: 'generateBoustrophedonPath',
  type: 'action',
  unsanitizedApiName: 'generate-boustrophedon-path',
  osdkMetadata: $osdkMetadata,
};
