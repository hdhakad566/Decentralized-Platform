# SeedShare Blockchain - Fixed Payment Gig (FPG) System

A decentralized platform for managing fixed-price agreements between founders and freelancers with milestone-based funding and bounty systems.

## 🚀 Key Features

### 1. Milestone Pre-Funding System
- **Founder Responsibility**: Founders must escrow funds for each milestone before freelancers can start work
- **Visibility**: Freelancers can see which milestones are funded and their amounts
- **Enforcement**: Smart contract prevents freelancers from starting unfunded milestones
- **Sequential Funding**: Each milestone must be funded before the next one can begin

### 2. Freelancer Bounty System
- **Mandatory Deposit**: Freelancers must post a refundable bounty before starting work
- **Admin-Controlled**: Bounty amounts are set by admin panel based on freelancer tier
- **Refundable**: Bounty is returned upon successful agreement completion
- **Non-Negotiable**: Enforced in all FPG agreements

### 3. Escrow Visibility
- **Real-time Status**: Freelancers can see funding status of all milestones
- **Amount Tracking**: Clear visibility of funded amounts for each milestone
- **Next Milestone Alert**: Notifications when next milestone needs founder top-up

## 🏗️ Architecture

### Smart Contracts
- **`FixedPaymentAgreement.sol`**: Individual agreement contract with milestone and bounty management
- **`FPGFactory.sol`**: Factory contract for deploying new agreements

### Frontend Components
- **`MilestoneFunding.tsx`**: Component for founders to fund milestones
- **`BountyPayment.tsx`**: Component for freelancers to pay bounties
- **Dashboard Pages**: Separate views for founders, freelancers, and admins

## 🔧 Technical Implementation

### Milestone Funding Flow
1. Founder creates agreement with milestones
2. Founder funds each milestone individually
3. Freelancer can only start funded milestones
4. Smart contract enforces funding requirements

### Bounty Payment Flow
1. Freelancer pays required bounty amount
2. Bounty is held in escrow during agreement
3. Admin can return bounty upon completion
4. Failed agreements may result in bounty forfeiture

### Escrow Management
- Funds are held securely in smart contracts
- Automatic payment upon milestone approval
- Fast payment option with 5% fee
- Dispute resolution system

## 📋 Usage

### For Founders
1. Create new FPG agreement
2. Fund milestones before freelancer starts
3. Review and approve milestone submissions
4. Release payments upon approval

### For Freelancers
1. Pay required bounty to start agreement
2. View funded milestone status
3. Start only funded milestones
4. Submit work for review and payment

### For Admins
1. Set bounty amounts by freelancer tier
2. Resolve disputes between parties
3. Return bounties upon completion
4. Manage platform parameters

## 🛠️ Development

### Prerequisites
- Node.js 16+
- Hardhat
- MetaMask or similar wallet

### Installation
```bash
npm install
npx hardhat compile
npx hardhat test
```

### Deployment
```bash
npx hardhat run scripts/deploy.js --network <network>
```

## 🔒 Security Features

- **ReentrancyGuard**: Prevents reentrancy attacks
- **Access Control**: Role-based permissions
- **Fund Validation**: Ensures correct payment amounts
- **Dispute Resolution**: Admin-mediated conflict resolution

## 📊 Benefits

### For Founders
- **Risk Mitigation**: Only pay for completed milestones
- **Quality Control**: Review work before payment
- **Flexibility**: Fund milestones as needed

### For Freelancers
- **Guaranteed Payment**: Funds are escrowed before work
- **Transparency**: Clear visibility of funding status
- **Fair Compensation**: Timely payment upon approval

### For Platform
- **Reduced Disputes**: Clear milestone-based structure
- **Trust Building**: Escrow system builds confidence
- **Scalability**: Automated payment processing

## 🔄 Backward Compatibility

The system maintains full backward compatibility with existing agreements while adding new features:
- Existing function signatures preserved
- New features are additive
- Gradual migration path available

## 📝 License

MIT License - see LICENSE file for details. "# seedshares-frontend" 
"# seedshares-frontend" 
