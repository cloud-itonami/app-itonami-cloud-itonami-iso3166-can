export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-can" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.canmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Can" as const;
export const ONTOLOGY_DISPLAY_NAME = "Canada Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Canada's public-sector market-entry actor, covering statutory compliance, regional-culture catalog, procurement phases, and the governor contract that enforces HARD flags such as" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/can-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatutoryObligation": "entityId",
  "RegionalCultureEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceGovernor": "entityId",
  "ProcurementRegistry": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-statutory-source": {
    "objectType": "StatutoryObligation",
    "primaryKey": "entityId"
  },
  "evaluate-governor-flags": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "register-procurement-entity": {
    "objectType": "ProcurementRegistry",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
