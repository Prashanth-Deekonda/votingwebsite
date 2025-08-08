# 🇮🇳 Digital Voting Portal - Blockchain Voting Website

A secure, transparent, and user-friendly digital voting platform built with Next.js, featuring Indian Election Commission design aesthetics and blockchain technology integration.

## 🌟 Features

### 🔐 Security & Authentication
- **Two-Factor Authentication** with OTP verification
- **Voter ID validation** with mobile number verification
- **Secure login system** with session management
- **Blockchain integration** for vote immutability

### 🎨 Design & User Experience
- **Indian Flag Color Theme** (Saffron, White, Green, Navy Blue)
- **Responsive Design** for all devices
- **Government Portal Aesthetics** inspired by Election Commission of India
- **Bilingual Support** (Hindi & English)
- **Accessibility Features** for all users

### 🗳️ Voting System
- **Real-time Voting** with instant feedback
- **Candidate Management** with detailed profiles
- **Live Results** with interactive charts
- **Vote Verification** and transparency

### 👨‍💼 Admin Panel
- **Election Management** (Start/Stop elections)
- **Candidate Registration** with complete profiles
- **Activity Logging** for audit trails
- **Statistics Dashboard** with live data

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- **Git** (optional)

### Installation

1. **Clone or create the project:**

\`\`\`bash
# Create new Next.js project
npx create-next-app@latest blockchain-voting-website --typescript --tailwind --eslint --app

# Navigate to project directory
cd blockchain-voting-website
\`\`\`

2. **Install dependencies:**

\`\`\`bash
# Install shadcn/ui
npx shadcn@latest init

# Install required UI components
npx shadcn@latest add button card input label badge textarea tabs radio-group progress

# Install additional packages
npm install @hookform/resolvers react-hook-form zod lucide-react recharts class-variance-authority clsx tailwind-merge
\`\`\`

3. **Copy the project files:**
   - Copy all the provided code files to their respective locations
   - Ensure proper folder structure as shown below

4. **Start development server:**

\`\`\`bash
npm run dev
\`\`\`

5. **Open in browser:**
   Navigate to \`http://localhost:3000\`

## 📁 Project Structure

\`\`\`
blockchain-voting-website/
├── app/                          # Next.js App Router
│   ├── admin/                    # Admin panel
│   │   └── page.tsx
│   ├── results/                  # Results page
│   │   └── page.tsx
│   ├── vote/                     # Voting page
│   │   └── page.tsx
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage
├── components/                   # Reusable components
│   └── ui/                       # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── badge.tsx
│       ├── textarea.tsx
│       ├── tabs.tsx
│       ├── radio-group.tsx
│       └── progress.tsx
├── lib/                          # Utility functions
│   ├── blockchain.ts             # Blockchain utilities
│   └── utils.ts                  # Helper functions
├── contracts/                    # Smart contracts
│   └── Voting.sol                # Solidity voting contract
├── public/                       # Static assets
├── package.json                  # Dependencies
├── tailwind.config.js            # Tailwind configuration
├── next.config.js                # Next.js configuration
└── README.md                     # This file
\`\`\`

## 🎯 Usage Guide

### For Voters

1. **Login Process:**
   - Enter your Voter ID and registered mobile number
   - Receive OTP on your mobile
   - Verify OTP to access the voting portal

2. **Casting Vote:**
   - Navigate to "Cast Your Vote" section
   - Review candidate information
   - Select your preferred candidate
   - Confirm your vote (cannot be changed)

3. **View Results:**
   - Check live election results
   - View vote distribution charts
   - Monitor voter turnout statistics

### For Administrators

1. **Access Admin Panel:**
   - Use admin credentials to login
   - Access election management features

2. **Manage Elections:**
   - Start/Stop elections
   - Monitor voting progress
   - View system logs

3. **Candidate Management:**
   - Add new candidates with complete profiles
   - Edit candidate information
   - Remove candidates (when election is stopped)

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern UI component library
- **Lucide React** - Beautiful icons

### Backend & Blockchain
- **Solidity** - Smart contract development
- **Ethers.js** - Ethereum interaction library
- **MetaMask** - Wallet integration

### Charts & Visualization
- **Recharts** - Data visualization library
- **React Hook Form** - Form management
- **Zod** - Schema validation

## 🎨 Design System

### Color Palette (Indian Flag Theme)
- **Saffron/Orange:** \`#FF9933\` - Energy, courage
- **White:** \`#FFFFFF\` - Peace, truth
- **Green:** \`#138808\` - Growth, prosperity
- **Navy Blue:** \`#000080\` - Vigilance, justice

### Typography
- **Primary Font:** Inter (system font)
- **Headings:** Bold, gradient text effects
- **Body:** Regular weight, high contrast

### Components
- **Cards:** Gradient backgrounds with flag colors
- **Buttons:** Gradient effects with hover animations
- **Forms:** Clean, accessible input fields
- **Charts:** Color-coded with theme colors

## 🔧 Configuration

### Environment Variables

Create a \`.env.local\` file in the root directory:

\`\`\`env
# Blockchain Configuration
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_NETWORK_ID=1
NEXT_PUBLIC_RPC_URL=https://mainnet.infura.io/v3/YOUR_KEY

# Database (if using)
DATABASE_URL=postgresql://...

# Authentication
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
\`\`\`

### Tailwind Configuration

The project uses a custom Tailwind configuration with Indian flag colors:

\`\`\`javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        saffron: '#FF9933',
        'indian-green': '#138808',
        'navy-blue': '#000080',
      }
    }
  }
}
\`\`\`

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub:**
\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git push origin main
\`\`\`

2. **Deploy to Vercel:**
   - Connect your GitHub repository
   - Configure environment variables
   - Deploy with one click

### Other Platforms

- **Netlify:** Connect GitHub repo and deploy
- **Railway:** \`railway login && railway deploy\`
- **AWS Amplify:** Use AWS console to deploy

## 🧪 Testing

### Run Tests

\`\`\`bash
# Install testing dependencies
npm install --save-dev jest @testing-library/react @testing-library/jest-dom

# Run tests
npm test
\`\`\`

### Test Coverage

- **Unit Tests:** Component testing
- **Integration Tests:** Page functionality
- **E2E Tests:** Complete user flows

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch:** \`git checkout -b feature/amazing-feature\`
3. **Commit changes:** \`git commit -m 'Add amazing feature'\`
4. **Push to branch:** \`git push origin feature/amazing-feature\`
5. **Open Pull Request**

### Development Guidelines

- Follow TypeScript best practices
- Use semantic commit messages
- Maintain consistent code formatting
- Add tests for new features
- Update documentation

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Getting Help

- **Documentation:** Check this README and code comments
- **Issues:** Create GitHub issues for bugs
- **Discussions:** Use GitHub Discussions for questions

### Common Issues

1. **Module not found errors:**
   \`\`\`bash
   npm install --save-dev @types/node
   \`\`\`

2. **Tailwind styles not loading:**
   - Check tailwind.config.js paths
   - Restart development server

3. **Component import errors:**
   \`\`\`bash
   npx shadcn@latest add [component-name]
   \`\`\`

## 🔮 Roadmap

### Upcoming Features

- [ ] **Multi-language Support** (Regional Indian languages)
- [ ] **Mobile App** (React Native version)
- [ ] **Biometric Authentication** (Fingerprint/Face ID)
- [ ] **Offline Voting** (PWA capabilities)
- [ ] **Advanced Analytics** (Voter behavior insights)
- [ ] **Accessibility Improvements** (Screen reader support)

### Version History

- **v1.0.0** - Initial release with basic voting functionality
- **v1.1.0** - Added Indian flag theme and enhanced UI
- **v1.2.0** - Implemented OTP authentication
- **v1.3.0** - Enhanced admin panel with candidate management

## 👥 Team

- **Frontend Development** - Modern React/Next.js implementation
- **UI/UX Design** - Indian government portal aesthetics
- **Blockchain Integration** - Ethereum smart contracts
- **Security** - Authentication and data protection

## 🙏 Acknowledgments

- **Election Commission of India** - Design inspiration
- **shadcn/ui** - Beautiful component library
- **Tailwind CSS** - Utility-first styling
- **Next.js Team** - Amazing React framework
- **Open Source Community** - Various libraries and tools

---

**Made with ❤️ for Indian Democracy 🇮🇳**

*"Your vote is your voice in democracy"*
