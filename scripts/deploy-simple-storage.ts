import { network } from "hardhat";

const { ethers, networkName } = await network.connect();

console.log(`Deploying Simple Storage to ${networkName}`);

const simpleStorage = await ethers.deployContract("SimpleStorage");

console.log("Waiting for the deployment tx to confirm");
await simpleStorage.waitForDeployment();

console.log("Simple Storage address:", await simpleStorage.getAddress());
