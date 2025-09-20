# UNA InfoSec Toolkit

A comprehensive security risk assessment tool for InfoSec professionals, built with React (TypeScript) frontend and NestJS backend.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │
│   (React)       │◄───┤   (NestJS)      │
│   Port: 5173    │    │   Port: 3005    │
└─────────────────┘    └─────────────────┘
```

## ✨ Features

- **Interactive Risk Calculation**: Likelihood × Impact formula with real-time scoring
- **Dual Matrix Views**: 5×5 detailed matrix and 3×3 simplified matrix
- **Color-coded Severity Levels**: Very Low (green) to Critical (red)
- **Risk Management**: Add, prioritize, and delete risks with automatic sorting
- **Local Storage**: Offline functionality with browser-based persistence
- **Professional UI**: Responsive design with Tailwind CSS
- **Backend Integration**: Consumes backend API for tool information

## 🚀 Quick Start

### Prerequisites
- Node.js 20.11+
- npm or yarn

### Development Setup

1. **Clone the repository:**
```bash
git clone <repository-url>
cd una-infosec-toolkit
```

2. **Install dependencies:**
```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

3. **Start the development servers:**
```bash
# Terminal 1 - Frontend
cd frontend
npm run dev

# Terminal 2 - Backend
cd backend
npm run start:dev
```

### Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3005

## 🛠️ Technology Stack

### Frontend
- **React 19** with TypeScript
- **Vite** for build tooling
- **TailwindCSS** for styling
- **React Hook Form** for form validation
- **Local Storage** for data persistence

### Backend
- **NestJS** with TypeScript
- **CORS** configured for frontend communication
- **RESTful API** endpoints

## 📁 Project Structure

```
una-infosec-toolkit/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── RiskCalculator.tsx
│   │   │   ├── RiskMatrix.tsx
│   │   │   └── InfoBanner.tsx
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript definitions
│   │   ├── utils/           # Helper functions
│   │   └── App.tsx          # Main application
│   ├── package.json
│   └── vite.config.ts
├── backend/                  # NestJS API
│   ├── src/
│   │   ├── app.controller.ts # API endpoints
│   │   ├── app.service.ts    # Business logic
│   │   └── main.ts          # Application bootstrap
│   └── package.json
├── docker-compose.yml       # Docker configuration (DB removed)
└── README.md               # This file
```

## 📊 Risk Calculation

- **Formula**: Risk Score = Likelihood × Impact
- **5×5 Matrix**: Likelihood (1-5) × Impact (1-5) = Score (1-25)
- **3×3 Matrix**: Simplified Low/Medium/High scale
- **Risk Levels**:
  - Very Low (1-4) - Green
  - Low (5-9) - Light Green
  - Medium (10-14) - Yellow
  - High (15-19) - Orange
  - Critical (20-25) - Red

## 🎯 Usage

1. **Enter Hazard**: Describe the risk scenario
2. **Select Likelihood**: Rate probability (1-5 scale)
3. **Select Impact**: Rate severity (1-5 scale)
4. **View Results**: See risk score, level, and matrix position
5. **Add to List**: Save risk for comparison and prioritization
6. **Switch Views**: Toggle between 5×5 and 3×3 matrices

## 🔧 Development Commands

### Frontend
```bash
cd frontend
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

### Backend
```bash
cd backend
npm run start:dev # Start development server
npm run build     # Build for production
npm run start     # Start production server
```

## 🌐 API Endpoints

### Backend Information
- `GET /` - Returns tool information and metadata

**Response:**
```json
{
  "name": "UNA Security Risk Calculator",
  "version": "1.0.0",
  "description": "A comprehensive risk assessment tool...",
  "features": [...],
  "author": "UNA InfoSec Team",
  "year": 2025
}
```

## 💾 Data Storage

- **Local Storage**: All risk data is stored in the browser's localStorage
- **Offline First**: Application works without backend connectivity
- **Data Persistence**: Risk calculations and lists persist across sessions
- **No Database**: Database removed from architecture for simplicity

## 🎨 UI Components

### InfoBanner
- Displays backend API information
- Shows connection status (online/offline)
- Expandable details view
- Color-coded status indicators

### RiskCalculator
- Interactive form for risk input
- Real-time calculation display
- Likelihood and impact selectors
- Risk list management

### RiskMatrix
- Visual 5×5 or 3×3 matrix representation
- Current selection highlighting
- Color-coded risk levels
- Interactive cells showing risk counts

## 🔍 Troubleshooting

### Common Issues

1. **Port conflicts**: Ensure ports 5173 and 3005 are available
2. **Node.js version**: Use Node.js 20.11+ for compatibility
3. **CORS errors**: Backend includes CORS configuration for localhost:5173
4. **Missing dependencies**: Run `npm install` in both frontend and backend

### Debug Commands

```bash
# Check if services are running
curl http://localhost:5173  # Frontend
curl http://localhost:3005  # Backend

# View development server logs
npm run dev  # Shows real-time logs
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ by UNA InfoSec Team**