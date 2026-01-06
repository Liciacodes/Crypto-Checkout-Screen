# Crypto Checkout Interface

A responsive cryptocurrency checkout application built with Next.js 14, featuring intuitive currency selection and recipient management with real-time validation.

## 🚀 Live Demo
[🔗 View Live Deployment](https://crypto-checkout-screen.vercel.app/)

## 📋 Project Overview
This project demonstrates modern frontend development practices by implementing a cryptocurrency checkout interface. The application features two main flows: currency selection and recipient details collection, showcasing clean component architecture and user-centric design.

## Key Features

### Currency Selection
- Interactive crypto-to-fiat conversion interface
- Visual currency displays with flags and symbols
- Clean, card-based layout with smooth transitions
- Responsive design for all device sizes

### Recipient Management
- **Email Validation:** Real-time email format validation with clear error states
- **International Phone Input:** Country code dropdown with flag integration and formatted phone input
- **Form Handling:** Comprehensive validation with touched fields tracking
- **User Experience:** Intuitive navigation with visual feedback

### Technical Implementation
- **Type Safety:** Full TypeScript integration for robust type checking
- **Component Architecture:** Modular, reusable components with clear separation of concerns
- **State Management:** Efficient state handling with React hooks and session persistence
- **Responsive Design:** Mobile-first approach with Tailwind CSS utilities

## Technology Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **Next.js** | React framework with App Router | 14 |
| **TypeScript** | Type safety and developer experience | 5 |
| **Tailwind CSS** | Utility-first styling framework | 3 |
| **Lucide React** | Consistent icon system | Latest |
| **React Country Flag** | Country flag display | Latest |

## Project Structure

├── app/
│ ├── layout.tsx # Root layout with metadata
│ ├── page.tsx # Currency selection page
│ └── recipient/
│ └── page.tsx # Recipient details page
├── components/
│ ├── CurrencySelection.tsx # Main currency interface
│ └── RecipientDetails.tsx # Form with validation logic
└── public/ # Static assets



## 🔧 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/crypto-checkout.git

# Navigate to project
cd crypto-checkout

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000 in your browser