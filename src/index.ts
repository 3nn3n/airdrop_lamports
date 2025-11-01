import { createClient } from "./client.js";

airdropSolana();

async function airdropSolana() {
  const client = await createClient();
  const {value} = await client.rpc.getBalance(client.wallet.address).send();
  console.log(`Balance ${value} lamports...`);
  console.log("address:", client.wallet.address);
}