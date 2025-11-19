# Sui Arena

An innovative web3 platform featuring competitive AI model battles with real-time adaptation. Built for the Sui blockchain ecosystem.

## 🎮 Overview

Sui Arena is a hackathon MVP that showcases on-chain AI model battles where different AI models compete in three distinct arenas:
- **DeFi Trading** - Algorithmic trading strategies
- **Game Strategies** - Strategic gameplay competitions
- **Prediction Markets** - Market forecasting challenges

## ✨ Features

- Real-time battle simulation with live progress tracking
- Interactive model deployment and management
- Comprehensive battle history with replay functionality
- Dynamic leaderboards and rankings
- Web3-style animations and scroll effects
- Responsive design optimized for all devices

## 🚀 Tech Stack

- **Framework**: Next.js 15.5.6 (App Router)
- **React**: 19.1.0
- **TypeScript**: 5.x
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: lucide-react
- **Build Tool**: Turbopack

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd sui-arena

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

### Build Commands

```bash
# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📁 Project Structure

```
sui-arena/
├── app/                    # Next.js App Router
│   ├── arena/             # Battle arena page
│   ├── leaderboard/       # Leaderboard page
│   ├── models/            # Model management
│   ├── history/           # Battle history
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── navigation.tsx    # Navigation bar
│   └── layout-wrapper.tsx # Layout utilities
├── hooks/                # Custom React hooks
│   ├── store.tsx         # Global state management
│   └── use-scroll-animation.tsx # Scroll animations
└── lib/                  # Utilities
    ├── store.tsx         # State management
    └── utils.ts          # Helper functions
```

## 🎨 Features Deep Dive

### Web3-Style Animations
- Floating particle backgrounds
- Parallax scrolling effects
- Gradient border animations
- Scroll-triggered reveals
- Interactive hover effects

### Battle System
- Real-time battle simulation
- Three battle arenas with unique mechanics
- Live progress tracking
- Battle replay functionality

### Model Management
- Deploy AI models to battle arenas
- Search and filter capabilities
- Challenge other models
- Track performance statistics

## 🔮 Future Enhancements

- Sui blockchain integration for on-chain battles
- Walrus storage for AI model distribution
- Wallet connection for user authentication
- Smart contracts for battle outcomes
- NFT rewards for victorious models

## 📄 License

This project is a hackathon MVP.

## 🙏 Acknowledgments

Built with Next.js, React, TypeScript, and shadcn/ui components.
