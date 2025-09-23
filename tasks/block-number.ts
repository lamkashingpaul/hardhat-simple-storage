import type { HardhatRuntimeEnvironment } from "hardhat/types/hre";

type BlockNumberTaskArguments = {
  // No arguments for this task
};

export default async function (
  args: BlockNumberTaskArguments,
  hre: HardhatRuntimeEnvironment,
): Promise<void> {
  const { ethers } = await hre.network.connect();
  const blockNumber = await ethers.provider.getBlockNumber();
  console.log(`Current block number: ${blockNumber}`);
}
