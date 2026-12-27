/**
 * EAFG-B05: custodian change-of-command turnover packet. The
 * packet is built from the standing population alone: counts by
 * status and location, the open loan-outs by name, and the two
 * signature lines (outgoing and incoming custodian) the face
 * renders. Nothing enters the packet that the population does
 * not carry.
 */
export interface TurnoverItem {
  readonly id: string;
  readonly name: string;
  readonly status: string;
  readonly location: string;
  readonly holder?: string;
}

export interface TurnoverPacket {
  readonly outgoingCustodian: string;
  readonly incomingCustodian: string;
  readonly totalItems: number;
  readonly countsByStatus: Readonly<Record<string, number>>;
  readonly countsByLocation: Readonly<Record<string, number>>;
  readonly openLoans: readonly { id: string; name: string; holder: string }[];
  readonly signatureLines: readonly string[];
  readonly complete: boolean;
}

export function buildTurnoverPacket(input: {
  readonly outgoingCustodian: string;
  readonly incomingCustodian: string;
  readonly items: readonly TurnoverItem[];
}): TurnoverPacket {
  const countsByStatus: Record<string, number> = {};
  const countsByLocation: Record<string, number> = {};
  const openLoans: { id: string; name: string; holder: string }[] = [];
  for (const item of input.items) {
    countsByStatus[item.status] = (countsByStatus[item.status] ?? 0) + 1;
    countsByLocation[item.location] = (countsByLocation[item.location] ?? 0) + 1;
    if (item.holder) openLoans.push({ id: item.id, name: item.name, holder: item.holder });
  }
  openLoans.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const complete =
    input.outgoingCustodian.trim().length > 0 &&
    input.incomingCustodian.trim().length > 0 &&
    input.outgoingCustodian !== input.incomingCustodian;
  return {
    outgoingCustodian: input.outgoingCustodian,
    incomingCustodian: input.incomingCustodian,
    totalItems: input.items.length,
    countsByStatus,
    countsByLocation,
    openLoans,
    signatureLines: complete
      ? [`Outgoing custodian: ${input.outgoingCustodian}`, `Incoming custodian: ${input.incomingCustodian}`]
      : [],
    complete,
  };
}
