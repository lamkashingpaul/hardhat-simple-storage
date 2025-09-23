import { verifyContract } from "@nomicfoundation/hardhat-verify/verify";
import hre, { network } from "hardhat";

const { ethers, networkName, networkConfig } = await network.connect();

console.log(`Deploying Simple Storage to ${networkName}`);

const simpleStorage = await ethers.deployContract("SimpleStorage");

console.log("Waiting for the deployment tx to confirm");
await simpleStorage.waitForDeployment();

console.log("Simple Storage address:", await simpleStorage.getAddress());

const localChainIds = [
  31337, // Default Hardhat network chain ID
  1337, // Common local development chain ID
];
const networkChainId = networkConfig.chainId;
if (
  networkChainId !== undefined &&
  !localChainIds.includes(networkChainId) &&
  process.env.ETHERSCAN_API_KEY
) {
  // Wait for 6 confirmations before verification
  await simpleStorage.deploymentTransaction()?.wait(6);
  console.log("Verifying contract on Etherscan...");
  await verifyContract(
    {
      address: await simpleStorage.getAddress(),
      constructorArgs: [],
      provider: "etherscan",
    },
    hre,
  );
}

console.log("Deployment script completed.");

const currentValue = await simpleStorage.retrieve();
console.log("Current Value:", currentValue.toString());

const tx = await simpleStorage.store(42);
await tx.wait();
console.log("Stored new value: 42");

const updatedValue = await simpleStorage.retrieve();
console.log("Updated Value:", updatedValue.toString());
