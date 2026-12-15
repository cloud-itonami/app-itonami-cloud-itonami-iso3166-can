import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProcurementEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    indigenousStrategyAccess: {
      displayName: 'IndigenousStrategyAccess';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrantName: {
      displayName: 'RegistrantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registryStatus: {
      displayName: 'RegistryStatus';
      multiplicity: false;
      nullable: false;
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
   * Creates a new procurement registry entry for an entity seeking access to Canadian public-sector procurement, including indigenous strategy access evaluation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indigenousStrategyAccess?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrantName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registryStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new procurement registry entry for an entity seeking access to Canadian public-sector procurement, including indigenous strategy access evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProcurementEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProcurementEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new procurement registry entry for an entity seeking access to Canadian public-sector procurement, including indigenous strategy access evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [indigenousStrategyAccess]
 * @param {ActionParam.PrimitiveType<"string">} registrantName
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registryStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProcurementEntity extends ActionDefinition<registerProcurementEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProcurementEntity';
    description: 'Creates a new procurement registry entry for an entity seeking access to Canadian public-sector procurement, including indigenous strategy access evaluation.';
    displayName: 'Register Procurement Entity';
    modifiedEntities: {
      ProcurementRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProcurementEntity.ParamsDefinition;
    rid: 'ri.action.register-procurement-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-procurement-entity';

    signatures: registerProcurementEntity.Signatures;
  };
  apiName: 'registerProcurementEntity';
  type: 'action';
  unsanitizedApiName: 'register-procurement-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProcurementEntity: registerProcurementEntity = {
  apiName: 'registerProcurementEntity',
  type: 'action',
  unsanitizedApiName: 'register-procurement-entity',
  osdkMetadata: $osdkMetadata,
};
