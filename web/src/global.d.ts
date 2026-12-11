/** Metadata values the Pendo SDK accepts for visitors and accounts. */
type PendoMetadataValue = string | number | boolean | string[] | null | undefined;

interface PendoVisitor {
  id: string;
  [field: string]: PendoMetadataValue;
}

interface PendoAccount {
  id: string;
  [field: string]: PendoMetadataValue;
}

interface PendoIdentity {
  visitor: PendoVisitor;
  account?: PendoAccount;
}

interface PendoInitializeOptions extends PendoIdentity {
  buildId?: string;
}

/** The Pendo web SDK, loaded by the install script in index.html. */
interface Pendo {
  initialize(options: PendoInitializeOptions): void;
  identify(identity: PendoIdentity): void;
  clearSession(): void;
}

declare var pendo: Pendo;
