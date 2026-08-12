import {
  type ChargeViaBankTransferPayload,
  Currency,
  KorapayClient,
  type KorapayResponse,
} from "@gray-adeyi/korapay-sdk";

// KoraPay client abstraction - keys from env KORAPAY_PUBLIC_KEY, KORAPAY_SECRET_KEY, KORAPAY_ENCRYPTION_KEY
// Instantiate lazily to avoid side effects on import

let _client: KorapayClient | null = null;

function getKoraClient(): KorapayClient {
  if (!_client) {
    _client = new KorapayClient();
  }
  return _client;
}

export async function getKoraBalances(): Promise<KorapayResponse<any>> {
  const client = getKoraClient();
  return await client.getBalances();
}

export async function chargeKoraBankTransfer(
  payload: ChargeViaBankTransferPayload
): Promise<KorapayResponse<any>> {
  const client = getKoraClient();
  return await client.chargeViaBankTransfer(payload);
}

export async function initializeKoraPayment(params: {
  reference: string;
  email: string;
  amount: number;
  currency?: Currency;
  narration?: string;
}) {
  const payload: ChargeViaBankTransferPayload = {
    reference: params.reference,
    customer: { email: params.email },
    amount: params.amount,
    currency: params.currency || Currency.NGN,
    narration: params.narration || "Resumi payment",
  };
  return chargeKoraBankTransfer(payload);
}

export { Currency };
export type { ChargeViaBankTransferPayload };
