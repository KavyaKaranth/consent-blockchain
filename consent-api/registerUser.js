const { Wallets } = require('fabric-network');
const fs = require('fs');
const path = require('path');

async function main() {
  const wallet = await Wallets.newFileSystemWallet('./wallet');

  const cert = fs.readFileSync(
    '../fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp/signcerts/cert.pem'
  ).toString();

  const keyDir =
    '../fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp/keystore';

  const keyFile = fs.readdirSync(keyDir)[0];
  const key = fs.readFileSync(path.join(keyDir, keyFile)).toString();

  const identity = {
    credentials: {
      certificate: cert,
      privateKey: key,
    },
    mspId: 'Org1MSP',
    type: 'X.509',
  };

  await wallet.put('appUser', identity);

  console.log('✅ appUser identity added to wallet');
}

main();
