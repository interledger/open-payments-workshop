/**
 * This script sets up an incoming payment on a receiving wallet address,
 * and creates two outgoing payments on the sending wallet address.
 *
 * One of the steps will be asking for an outgoing payment grant for the sending wallet address.
 * Since this needs user interaction, you will need to navigate to the URL, and accept the interactive grant.
 *
 * To start, please add the variables for configuring the client & the wallet addresses for the payment.
 */

import {
  createAuthenticatedClient,
  isFinalizedGrantWithAccessToken,
} from "@interledger/open-payments";
import readline from "readline/promises";

(async () => {
  const readlineInterface = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const promptNextStep = () =>
    readlineInterface.question(`\nPress enter for next step...\n`);

  // Client configuration
  const PRIVATE_KEY_PATH = "private.key";
  const KEY_ID = "";

  // Make sure the wallet addresses starts with https:// (not $)
  const CLIENT_WALLET_ADDRESS_URL = "";
  const SENDING_WALLET_ADDRESS_URL = "";
  const RECEIVING_WALLET_ADDRESS_URL = "";

  // 1. Create client
  // 2. Get wallet addresses
  // 3. Get incoming payment grant
  // 4. Create incoming payment on receiver's wallet address
  // 5. Create & accept outgoing payment grant on sender's wallet address
  // 6. Continue outgoing payment grant
  // 7. Create first outgoing payment
  // 8. Create second outgoing payment

  process.exit();
})();
