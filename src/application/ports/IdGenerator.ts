/** Produces globally unique, opaque identifiers for creatures and trainers. */
export interface IdGenerator {
  next(): string;
}
