# Host Management UI

Modern React + TypeScript + Material-UI interface for managing network host records with automated grouping and merging.

[![React](https://img.shields.io/badge/React-18.2-blue)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)](https://www.typescriptlang.org/)
[![Material-UI](https://img.shields.io/badge/Material--UI-5.14-blue)](https://mui.com)
[![Vite](https://img.shields.io/badge/Vite-4.4-purple)](https://vitejs.dev)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [Testing](#testing)
- [Docker](#docker)
- [Development](#development)

## 🎯 Overview

A responsive web interface built with Material-UI that provides an intuitive way to view, search, and consolidate network host records. Connects to the backend REST API for all data operations.

**Backend Repository:** [host-management-api]([https://github.com/YOUR_USERNAME/host-management-api]

## 🛠️ Technology Stack

- **Framework**: React 18.2
- **Language**: TypeScript 5.2
- **UI Library**: Material-UI 5.14
- **Build Tool**: Vite 4.4
- **Routing**: React Router DOM 6.16
- **HTTP Client**: Axios 1.5
- **State Management**: React Context API
- **Testing**: Vitest + React Testing Library
- **Styling**: MUI sx prop

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher
- Backend API running on `http://localhost:8080`

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Adit2404/host-management-frontend
   git clone 
   cd host-management-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Configure API URL** (edit `.env`)
   ```env
   VITE_API_URL=http://localhost:8080/api
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open browser**
   ```
   http://localhost:3000
   ```

### Quick Test

```bash
# Make sure backend is running first!
curl http://localhost:8080/api/hosts/groups

# Then start frontend
npm run dev
```

## ⚙️ Configuration

### Environment Variables

Create `.env` file:

```env
# Backend API URL
VITE_API_URL=http://localhost:8080/api

# Application Settings
VITE_APP_NAME=Host Management System
VITE_APP_VERSION=1.0.0
```

### API Configuration

Edit `src/api.ts` to change API settings:

```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
```

### Theme Customization

Edit `src/App.tsx` to customize colors:

```typescript
const theme = createTheme({
  palette: {
    primary: {
      main: '#2563eb',  // Change to your brand color
    },
    secondary: {
      main: '#10b981',
    },
  },
});
```

## 📁 Project Structure

```
host-management-ui/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── HostListView.tsx          # Main host list with table
│   │   └── HostDetailView.tsx        # Host detail and merge page
│   ├── context/
│   │   └── HostContext.tsx           # Global state management
│   ├── test/
│   │   ├── setup.ts                  # Test configuration
│   │   └── HostListView.test.tsx    # Component tests
│   ├── api.ts                        # API client (Axios)
│   ├── types.ts                      # TypeScript interfaces
│   ├── App.tsx                       # Main app with theme & routing
│   └── main.tsx                      # Application entry point
├── index.html                         # HTML template
├── package.json                       # Dependencies
├── tsconfig.json                      # TypeScript config
├── vite.config.ts                     # Vite config
├── Dockerfile.frontend                # Docker configuration
├── nginx.conf                         # Nginx config for production
├── .env.example                       # Environment template
└── README.md                          # This file
```

## 🏗️ Building

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

Output: `dist/` directory

### Preview Production Build
```bash
npm run preview
```

### Build Statistics
```bash
npm run build -- --mode production
```

## 🐳 Docker

### Build Docker Image

```bash
docker build -f Dockerfile.frontend -t host-management-ui .
```

## 🎯 Features in Detail

### Search Functionality
- Real-time search as you type
- Searches across all properties (IP, names, roles, protocols, OS)
- Clear button to reset search

### Host Grouping
- Similar hosts are automatically grouped
- Expandable rows to view all similar records
- Visual indicators for group size

### Merge Preview
- Live preview of merged result
- Shows combined properties
- Updates as selection changes
- Gradient styled preview card

### Statistics Dashboard
- Total groups count
- Non-consolidated count
- Consolidated count
- Visual card layout

## 🚀 Deployment

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy `dist/` folder to Netlify

3. Add environment variable:
   ```
   VITE_API_URL=https://your-api-url.com/api
   ```

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Material-UI Documentation](https://mui.com/material-ui/getting-started/)
- [Vite Documentation](https://vitejs.dev/guide/)
- [React Router Documentation](https://reactrouter.com/)

## 🔗 Related Repositories

- **Backend:** [host-management-api](https://github.com/Adit2404/host-management-api - Spring Boot REST API
