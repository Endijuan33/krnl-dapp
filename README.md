# KRNL dApp - Decentralized Workflow Execution Platform

A modern, production-ready Next.js application for building and executing cryptographically verified workflows using the KRNL Protocol. Integrates EIP-712 delegation, EIP-7702 account abstraction, and Sepolia testnet for secure, verifiable smart contract interactions.

## Overview

KRNL dApp enables developers to:
- **Build Workflows**: Define multi-step workflows with HTTP, EVM read/write, and bundling operations
- **Select Kernels**: Choose from verified kernel executors (Oracle, AI, Random, Cross-chain, etc.)
- **Execute Safely**: Submit workflows with cryptographic signatures and real-time execution tracking
- **Manage Delegations**: Grant/revoke account delegation rights with EIP-712 signatures
- **Monitor History**: Track all workflow executions with detailed logs and results

## Features

### Core Features
- **Workflow Builder**: Intuitive interface to create complex workflows with multiple steps
- **Kernel Marketplace**: Browse and select from verified kernel executors
- **Execution Engine**: Real-time workflow execution with progress tracking
- **Delegation Manager**: EIP-712 signed delegation for account abstraction (EIP-7702)
- **Execution History**: Complete audit trail of all workflow executions
- **Sepolia Testnet**: Safe testing environment with faucet support

### Technical Features
- **Type-Safe**: 100% TypeScript with strict type checking
- **EIP-712 Signing**: Cryptographically signed delegations and transactions
- **EIP-7702 Support**: Account abstraction and delegation capabilities
- **Real-time Updates**: Live execution status and result streaming
- **Error Handling**: Comprehensive error messages and recovery flows
- **Responsive Design**: Mobile-first UI with Tailwind CSS and shadcn/ui

## Project Structure

\`\`\`
krnl-dapp/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Home page with wallet connection
│   ├── globals.css             # Global styles and design tokens
│   ├── delegation/
│   │   └── page.tsx            # Delegation management page
│   └── dapp/
│       └── page.tsx            # dApp builder main page
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── wallet-connect.tsx      # Wallet connection component
│   ├── account-authorization.tsx # Account auth component
│   ├── krnl-dashboard.tsx      # Main dashboard
│   └── dapp/
│       ├── workflow-builder.tsx    # Workflow configuration
│       ├── kernel-selector.tsx     # Kernel selection UI
│       ├── workflow-executor.tsx   # Execution interface
│       └── workflow-history.tsx    # Execution history
├── lib/
│   ├── krnl-sdk.tsx            # KRNL SDK utilities
│   └── utils.ts                # Helper functions
├── .env.example                # Environment variables template
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
\`\`\`

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- MetaMask or compatible Web3 wallet
- Sepolia testnet ETH (from faucet)

### Installation

1. **Clone and Install**
\`\`\`bash
git clone <repository-url>
cd krnl-dapp
npm install
\`\`\`

2. **Setup Environment Variables**
\`\`\`bash
cp .env.example .env.local
# Edit .env.local with your configuration
\`\`\`

3. **Start Development Server**
\`\`\`bash
npm run dev
\`\`\`

4. **Open in Browser**
\`\`\`
http://localhost:3000
\`\`\`

## Configuration

### Environment Variables

All required environment variables are documented in `.env.example`. Key variables:

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_DELEGATED_CONTRACT_ADDRESS` | KRNLDelegatedAccount contract address | Yes |
| `NEXT_PUBLIC_KRNL_NODE_URL` | KRNL node endpoint | Yes |
| `NEXT_PUBLIC_SEPOLIA_RPC_URL` | Sepolia RPC endpoint | Yes |
| `NEXT_PUBLIC_PIMLICO_BUNDLER_URL` | EIP-4337 bundler endpoint | Yes |
| `NEXT_PUBLIC_PIMLICO_PAYMASTER_URL` | Gas sponsorship paymaster | Yes |

### Smart Contract Setup

1. **Deploy KRNLDelegatedAccount**
\`\`\`bash
# Using Foundry
forge create --rpc-url $SEPOLIA_RPC_URL \
  --private-key $PRIVATE_KEY \
  src/KRNLDelegatedAccount.sol:KRNLDelegatedAccount
\`\`\`

2. **Update Contract Address**
\`\`\`bash
# In .env.local
NEXT_PUBLIC_DELEGATED_CONTRACT_ADDRESS=0x...
\`\`\`

## Usage Guide

### 1. Connect Wallet

- Click "Connect Wallet" on the home page
- Approve connection in MetaMask
- Ensure you're on Sepolia testnet

### 2. Manage Delegations

Navigate to `/delegation`:
- **Grant Delegation**: Authorize a delegate with specific rights
- **Revoke Delegation**: Remove delegation rights
- **Check Status**: Verify delegation validity

### 3. Build Workflows

Go to `/dapp` and use the Workflow Builder:

1. **Configure Basics**
   - Set Chain ID (Sepolia: 11155111)
   - Input sender and delegate addresses
   - Specify target contract and function

2. **Add Steps**
   - HTTP: Call external APIs
   - EVM_READ: Read contract state
   - EVM_ENCODER: Encode contract calls
   - BUNDLE: Batch transactions

3. **Select Kernels**
   - Choose verified kernel executors
   - Configure kernel parameters
   - Review kernel attestations

4. **Execute Workflow**
   - Review execution summary
   - Submit to KRNL node
   - Monitor real-time progress
   - View results and logs

### 4. Monitor Execution

- **Execution Tab**: Real-time status updates
- **History Tab**: Complete execution logs
- **Results**: JSON output from kernels
- **Errors**: Detailed error messages and recovery steps

## API Integration

### KRNL Node Communication

\`\`\`typescript
// Submit workflow
const response = await fetch(process.env.NEXT_PUBLIC_KRNL_NODE_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    chainId: 11155111,
    sender: userAddress,
    delegate: delegateAddress,
    steps: workflowSteps,
    kernels: selectedKernels
  })
})
\`\`\`

### Blockchain Interaction

Uses `viem` for:
- Wallet connection and signing
- EIP-712 typed data signing
- Contract interaction via ABI
- Transaction submission and monitoring
- Event listening and filtering

## Testing

### Test on Sepolia Testnet

1. **Get Sepolia ETH**
   - https://www.sepoliafaucet.com
   - https://faucet.quicknode.com/sepolia

2. **Deploy Test Contracts**
\`\`\`bash
forge create --rpc-url https://1rpc.io/sepolia \
  --private-key $PRIVATE_KEY \
  src/KRNLDelegatedAccount.sol:KRNLDelegatedAccount
\`\`\`

3. **Test Delegation Flow**
   - Grant delegation with EIP-712 signature
   - Execute delegated call
   - Revoke delegation

4. **Test Workflow Execution**
   - Create simple workflow
   - Select test kernel
   - Execute and monitor
   - Verify results in history

### Example Workflows

**Oracle Workflow**: Fetch real-time stock prices
\`\`\`json
{
  "chainId": 11155111,
  "steps": [
    {
      "name": "fetch_price",
      "type": "HTTP",
      "config": { "url": "https://api.example.com/price" }
    },
    {
      "name": "encode_call",
      "type": "EVM_ENCODER",
      "config": { "abi": "...", "function": "updatePrice" }
    }
  ]
}
\`\`\`

## Troubleshooting

### Wallet Connection Issues
- Ensure MetaMask is installed and unlocked
- Verify you're on Sepolia testnet
- Try refreshing the page
- Clear browser cache and cookies

### Transaction Failures
- Check Sepolia ETH balance
- Verify contract address is correct
- Ensure delegation hasn't expired
- Review gas settings in .env

### Workflow Execution Errors
- Verify kernel configuration
- Check step parameters match expected types
- Review kernel responses in history
- Check KRNL node status and connectivity

### Type Errors
- Ensure all environment variables are set
- Verify contract ABI matches implementation
- Check TypeScript strict mode is enabled

## Performance Optimization

- **Code Splitting**: Lazy load dApp components
- **Image Optimization**: Use Next.js Image component
- **Caching**: Implement SWR for data fetching
- **Bundle Size**: Tree-shake unused dependencies

## Security Considerations

- **EIP-712 Signing**: All delegations are cryptographically signed
- **RLS**: Row-level security for database operations
- **Input Validation**: Strict validation of all user inputs
- **Error Messages**: No sensitive data in error messages
- **Testnet Only**: Currently configured for Sepolia testnet

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
\`\`\`bash
git push origin main
\`\`\`

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Import repository
   - Add environment variables
   - Deploy

3. **Verify Deployment**
   - Check all environment variables are set
   - Test wallet connection
   - Verify contract interactions

### Production Checklist

- [ ] All environment variables configured
- [ ] Contract addresses verified
- [ ] RPC endpoints tested
- [ ] Error handling reviewed
- [ ] Security audit completed
- [ ] Performance tested
- [ ] Mobile responsiveness verified
- [ ] Accessibility compliance checked

## Documentation & Resources

- **KRNL Documentation**: https://docs.krnl.xyz/
- **KRNL Platform**: https://app.platform.lat/
- **KRNL Sandbox**: https://sandbox.platform.lat/
- **Sepolia Testnet**: https://sepolia.etherscan.io/
- **EIP-712**: https://eips.ethereum.org/EIPS/eip-712
- **EIP-7702**: https://eips.ethereum.org/EIPS/eip-7702
- **viem Documentation**: https://viem.sh/
- **Next.js Documentation**: https://nextjs.org/docs

## Support & Community

- **Discord**: https://discord.gg/krnl-labs
- **GitHub Issues**: Report bugs and request features
- **Documentation**: https://docs.krnl.xyz/
- **Email Support**: support@krnl.xyz

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - See LICENSE file for details

## Disclaimer

This is a testnet application for development and testing purposes. Do not use with mainnet funds or production contracts without thorough security audits and professional review.

---

**Last Updated**: October 2025
**Version**: 1.0.0
**Status**: Production Ready
