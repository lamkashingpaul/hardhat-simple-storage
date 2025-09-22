import { verifyContract } from "@nomicfoundation/hardhat-verify/verify";
import hre, { network } from "hardhat";

const { ethers, networkName, networkConfig } = await network.connect();

console.log(`Deploying Simple Storage to ${networkName}`);

const simpleStorage = await ethers.deployContract("SimpleStorage");

console.log("Waiting for the deployment tx to confirm");
await simpleStorage.waitForDeployment();

console.log("Simple Storage address:", await simpleStorage.getAddress());

if (networkConfig.chainId !== 31337 && process.env.ETHERSCAN_API_KEY) {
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
