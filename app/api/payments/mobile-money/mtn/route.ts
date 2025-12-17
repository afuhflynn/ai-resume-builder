// import { TargetEnvironment, MtnMomoPayment } from "@spreeloop/mtn_momo";
// import { NextRequest, NextResponse } from "next/server";

import { NextResponse } from "next/server";

// export default async function POST(req: NextRequest) {
//   const { phoneNumber, amount } = await req.json();

//   try {
//     const payment = MtnMomoPayment.createPayment({
//       xTargetEnvironment: TargetEnvironment.prod, // Use TargetEnvironment.test for sandbox
//       apiUserKey: process.env.MOMO_COLLECTIONS_USER_SECRET!,
//     });

//     const transactionId = await collections.requestToPay({
//       amount: amount.toString(),
//       currency: "EUR", // Use the correct currency for your region
//       externalId: "your_unique_transaction_id", // Generate a unique ID for each transaction
//       payer: {
//         partyIdType: "MSISDN",
//         partyId: phoneNumber,
//       },
//       payerMessage: "Payment for your order",
//       payeeNote: "Order payment",
//     });

//     return NextResponse.json({ transactionId });
//   } catch (error) {
//     return NextResponse.json(
//       { message: "Payment initiation failed", error: error.message },
//       { status: 500 }
//     );
//   }
// }

export function POST() {
  return NextResponse.json("Simple route");
}
