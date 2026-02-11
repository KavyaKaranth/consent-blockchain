const { Gateway, Wallets } = require('fabric-network');
const path = require('path');
const fs = require('fs');

const ccpPath = path.resolve(__dirname, 'wallet', 'connection-org1.json');

async function connect() {
  const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));
  const wallet = await Wallets.newFileSystemWallet('./wallet');

  const gateway = new Gateway();
  await gateway.connect(ccp, {
    wallet,
    identity: 'appUser',
    discovery: { enabled: true, asLocalhost: true },
  });

  const network = await gateway.getNetwork('mychannel');
  const contract = network.getContract('consent');

  return { gateway, contract };
}

async function submitTx(fn, ...args) {
  const { gateway, contract } = await connect();
  const result = await contract.submitTransaction(fn, ...args);
  await gateway.disconnect();
  return result.toString();
}

async function evaluateTx(fn, ...args) {
  const { gateway, contract } = await connect();
  const result = await contract.evaluateTransaction(fn, ...args);
  await gateway.disconnect();
  return result.toString();
}

module.exports = { submitTx, evaluateTx };
