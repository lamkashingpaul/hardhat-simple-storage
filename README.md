# Hardhat Simple Storage

This project is part of **Lesson 6: Hardhat Simple Storage** from the [Learn Blockchain, Solidity, and Full Stack Web3 Development with JavaScript – 32-Hour Course](https://www.youtube.com/watch?v=gyMwXuJrbJQ) by Patrick Collins.

A comprehensive Hardhat project demonstrating smart contract deployment, interaction, testing, and verification using TypeScript, Mocha, and Ethers.js v6.

## Course Outline

This project follows the course structure:

- **(08:20:17)** Lesson 6: Hardhat Simple Storage
- **(08:29:42)** Hardhat Setup Troubleshooting
- **(08:31:50)** Hardhat Setup Continued
- **(08:33:10)** Deploying SimpleStorage from Hardhat
- **(08:41:44)** Networks in Hardhat
- **(08:51:15)** Programmatic Verification
- **(09:06:36)** Interacting with Contracts in Hardhat
- **(09:10:50)** Custom Hardhat Tasks
- **(09:18:13)** Hardhat Localhost Node
- **(09:23:10)** The Hardhat Console
- **(09:26:13)** Running Tests
- **(09:44:40)** Solidity Coverage

> **⚠️ Note:** This project uses Hardhat 3, which has some differences from the course's Hardhat 2. Some features covered in the course, such as gas reporting, are not available or work differently in Hardhat 3. These sections have been adapted or skipped accordingly.

## Project Overview

This project includes:

- A `SimpleStorage` smart contract that stores and retrieves values
- TypeScript deployment scripts with programmatic verification
- Custom Hardhat tasks for blockchain interaction
- Comprehensive test suite using Mocha and Chai
- Network configuration for local and testnet deployment
- Solidity code coverage analysis

## Prerequisites

- Node.js >= 25
- pnpm package manager
- Metamask or another Web3 wallet
- Sepolia testnet ETH (for testnet deployment)
- Etherscan API key (for contract verification)

## Getting Started

### Installation

```shell
# Clone the repository
git clone https://github.com/lamkashingpaul/hardhat-simple-storage
cd hardhat-simple-storage

# Install dependencies
pnpm install
```

### Environment Setup

Create a `.env` file in the project root:

```env
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_INFURA_KEY
SEPOLIA_PRIVATE_KEY=your_private_key_here
ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

**⚠️ Security Warning:** Never commit your `.env` file or expose your private keys!

## Smart Contract

The `SimpleStorage.sol` contract demonstrates:

- Storing and retrieving a favorite number
- Working with structs (`Person`)
- Using arrays and mappings
- Basic state management

```solidity
contract SimpleStorage {
    uint256 favoriteNumber;

    struct Person {
        uint256 favoriteNumber;
        string name;
    }

    Person[] public people;
    mapping(string => uint256) public nameToFavoriteNumber;

    function store(uint256 _favoriteNumber) public { }
    function retrieve() public view returns (uint256) { }
    function addPerson(string memory _name, uint256 _favoriteNumber) public { }
}
```

## Deploying SimpleStorage from Hardhat

### Deploy to Hardhat Network (Default)

```shell
pnpm hardhat run scripts/deploy-simple-storage.ts
```

### Deploy to Sepolia Testnet

```shell
pnpm hardhat run scripts/deploy-simple-storage.ts --network sepolia
```

The deployment script automatically:

- Deploys the contract
- Waits for confirmations
- Verifies on Etherscan (if on testnet)
- Interacts with the deployed contract

## Networks in Hardhat

This project supports multiple network types configured in [hardhat.config.ts](hardhat.config.ts):

### Local Development Networks

```shell
# Default Hardhat network (in-memory)
pnpm hardhat run scripts/deploy-simple-storage.ts

# Hardhat simulated mainnet
pnpm hardhat run scripts/deploy-simple-storage.ts --network hardhatMainnet

# Hardhat simulated Optimism
pnpm hardhat run scripts/deploy-simple-storage.ts --network hardhatOp
```

### Testnet Deployment

```shell
# Sepolia testnet
pnpm hardhat run scripts/deploy-simple-storage.ts --network sepolia
```

## Programmatic Verification

The deployment script includes automatic contract verification on Etherscan for non-local networks. The verification:

- Waits for 6 block confirmations
- Only runs on public networks
- Requires `ETHERSCAN_API_KEY` in environment
- Uses the `@nomicfoundation/hardhat-verify` plugin

Manual verification:

```shell
pnpm hardhat verify --network sepolia <CONTRACT_ADDRESS>
```

## Interacting with Contracts in Hardhat

### Using the Deployment Script

The [deploy-simple-storage.ts](scripts/deploy-simple-storage.ts) script demonstrates contract interaction:

```typescript
// Read current value
const currentValue = await simpleStorage.retrieve();

// Update the value
const tx = await simpleStorage.store(42);
await tx.wait();

// Read updated value
const updatedValue = await simpleStorage.retrieve();
```

### Using Hardhat Console

```shell
pnpm hardhat console --network localhost
```

```javascript
const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
const simpleStorage = await SimpleStorage.attach("CONTRACT_ADDRESS");
await simpleStorage.store(777);
const value = await simpleStorage.retrieve();
console.log(value.toString());
```

## Custom Hardhat Tasks

Custom tasks are defined in the [tasks](tasks) directory.

### Available Tasks

```shell
# List all accounts
pnpm hardhat accounts

# Get current block number
pnpm hardhat block-number

# Run on specific network
pnpm hardhat block-number --network sepolia
```

### Creating Custom Tasks

Tasks are defined in [hardhat.config.ts](hardhat.config.ts) and implemented in separate files:

```typescript
const printBlockNumber = task("block-number", "Prints the current block number")
  .setAction(() => import("./tasks/block-number.js"))
  .build();
```

#### Example: Accounts Task

The `accounts` task is a custom implementation that lists all available accounts. This was included by default in Hardhat v2 but needs to be manually implemented in Hardhat v3.

Implementation in [tasks/accounts.ts](tasks/accounts.ts):

```typescript
import type { HardhatRuntimeEnvironment } from "hardhat/types/hre";

export default async function (
  args: AccountsTaskArguments,
  hre: HardhatRuntimeEnvironment
): Promise<void> {
  const { ethers } = await hre.network.connect();
  const accounts = await ethers.getSigners();
  console.log("Accounts:");
  for (let i = 0; i < accounts.length; i++) {
    console.log(
      `${i.toString().padStart(2, " ")}: ${await accounts[i].getAddress()}`
    );
  }
}
```

Task registration in [hardhat.config.ts](hardhat.config.ts):

```typescript
const printAccounts = task("accounts", "Prints the list of accounts")
  .setAction(() => import("./tasks/accounts.js"))
  .build();

export default defineConfig({
  tasks: [printAccounts, printBlockNumber],
  // ... rest of config
});
```

## Hardhat Localhost Node

Start a persistent local blockchain node:

```shell
pnpm hardhat node
```

This starts a JSON-RPC server at `http://127.0.0.1:8545/` with:

- 20 funded test accounts
- Persistent state during the session
- Detailed logging of transactions

Deploy to the local node:

```shell
pnpm hardhat run scripts/deploy-simple-storage.ts --network localhost
```

## The Hardhat Console

Interactive JavaScript environment for contract interaction:

```shell
# Start console on default network
pnpm hardhat console

# Start console on specific network
pnpm hardhat console --network localhost
```

Example console commands:

```javascript
// Get signers
const [deployer] = await ethers.getSigners();

// Deploy contract
const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
const simpleStorage = await SimpleStorage.deploy();
await simpleStorage.waitForDeployment();

// Interact with contract
await simpleStorage.store(123);
const value = await simpleStorage.retrieve();
console.log(value.toString());
```

## Running Tests

### Run All Tests

```shell
pnpm hardhat test
```

### Run Specific Test Types

```shell
# Run only Mocha tests
pnpm hardhat test mocha

# Run only Solidity tests (if using Foundry)
pnpm hardhat test solidity
```

### Test Structure

Tests are located in [test/SimpleStorage.ts](test/SimpleStorage.ts) and cover:

- Contract deployment
- Storing and retrieving values
- Adding people to the contract
- Mapping functionality

## Solidity Coverage

Generate code coverage reports to ensure comprehensive testing:

```shell
pnpm hardhat test --coverage
```

This generates:

- Coverage report in the terminal
- HTML report in `coverage/` directory
- `lcov.info` file for CI/CD integration
- Detailed coverage data in `coverage/data/` directory

View the detailed HTML report:

```shell
# Open coverage/index.html in your browser
```

Coverage metrics include:

- Statement coverage
- Branch coverage
- Function coverage
- Line coverage

## Project Structure

```
hardhat-simple-storage/
├── contracts/              # Solidity smart contracts
│   └── SimpleStorage.sol
├── scripts/                # Deployment scripts
│   └── deploy-simple-storage.ts
├── tasks/                  # Custom Hardhat tasks
│   ├── accounts.ts
│   └── block-number.ts
├── test/                   # Test files
│   └── SimpleStorage.ts
├── artifacts/              # Compiled contracts
├── cache/                  # Hardhat cache
├── coverage/               # Coverage reports
├── hardhat.config.ts       # Hardhat configuration
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
└── .env                    # Environment variables (not committed)
```

## Useful Commands

```shell
# Compile contracts
pnpm hardhat compile

# Clean artifacts
pnpm hardhat clean

# List available tasks
pnpm hardhat help

# Get network information
pnpm hardhat node-info

# Format code
pnpm format

# Lint code
pnpm lint

# Run CI checks
pnpm ci
```

## Hardhat 3 Beta Features

This project uses Hardhat 3 Beta, which includes:

- Improved TypeScript support
- Enhanced network simulation capabilities
- Better error messages and debugging
- Optimized compilation and testing

Learn more: [Hardhat 3 Getting Started Guide](https://hardhat.org/docs/getting-started#getting-started-with-hardhat-3)

## Troubleshooting

### Common Issues

**Issue:** `Error HH12: Hardhat Network is not running`

- **Solution:** Start the Hardhat node with `pnpm hardhat node` before running scripts with `--network localhost`

**Issue:** `Error: insufficient funds for intrinsic transaction cost`

- **Solution:** Ensure your account has enough ETH (use a faucet for testnet)

**Issue:** `Error: could not detect network`

- **Solution:** Check your RPC URL in `.env` file and ensure the network is accessible

**Issue:** Etherscan verification fails

- **Solution:** Verify your API key is correct and wait a few minutes before retrying

### Getting Help

- [Hardhat Documentation](https://hardhat.org/docs)
- [Hardhat 3 Beta Telegram Group](https://hardhat.org/hardhat3-beta-telegram-group)
- [GitHub Issues](https://github.com/NomicFoundation/hardhat/issues)

## Resources

- [Course Video](https://www.youtube.com/watch?v=gyMwXuJrbJQ)
- [Hardhat Documentation](https://hardhat.org/)
- [Ethers.js v6 Documentation](https://docs.ethers.org/v6/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [Sepolia Faucet](https://sepoliafaucet.com/)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

This is a personal practice exercise created to learn and experiment with Hardhat 3, following concepts from the FreeCodeCamp blockchain development course.

## Acknowledgments

Special thanks to [Patrick Collins](https://github.com/PatrickAlphaC) and [FreeCodeCamp](https://www.freecodecamp.org/) for the comprehensive blockchain development course
