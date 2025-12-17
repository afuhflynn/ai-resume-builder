// import { OrangeMoneyPayment, TargetEnvironment } from "@spreeloop/orange_money";
// import { NextRequest, NextResponse } from "next/server";

import { NextResponse } from "next/server";

// export default async function POST(req: NextRequest) {
//   const { phoneNumber, amount, transactionId } = await req.json();

//   try {
//     const payment = OrangeMoneyPayment.createPayment({
//       targetEnvironment: TargetEnvironment.prod, // Use TargetEnvironment.test for sandbox
//       apiUserName: process.env.ORANGE_MONEY_API_USER!,
//       apiPassword: process.env.ORANGE_MONEY_API_PASSWORD!,
//       xAuthToken: process.env.ORANGE_MONEY_MERCHANT_KEY!,
//       logger: console,
//     });

//     // Get an access token (this is required before you can request a payment)
//     const accessTokenResponse = await payment.getAccessToken();
//     const accessToken = accessTokenResponse.access_token;

//     // Get a pay token
//     const payTokenResponse = await payment.getPayToken(accessToken);
//     const payToken = payTokenResponse.payToken;

//     // Initiate the payment
//     const initializationResponse = await payment.initializeOrangeMoneyPayment({
//       description: "Payment for order",
//       subscriberNumber: phoneNumber,
//       transactionId: transactionId,
//       amount: amount,
//       notifUrl: process.env.ORANGE_MONEY_NOTIF_URL,
//       payToken: payToken,
//       accessToken: accessToken,
//     });

//     return NextResponse.json(initializationResponse);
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
