import type { HardhatRuntimeEnvironment } from "hardhat/types/hre";

type AccountsTaskArguments = {
  // No arguments for this task
};

export default async function (
  args: AccountsTaskArguments,
  hre: HardhatRuntimeEnvironment,
): Promise<void> {
  const { ethers } = await hre.network.connect();
  const accounts = await ethers.getSigners();
  console.log("Accounts:");
  for (let i = 0; i < accounts.length; i++) {
    console.log(
      `${i.toString().padStart(2, " ")}: ${await accounts[i].getAddress()}`,
    );
  }
}
