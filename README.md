# Chunks - English Speaking Practice App

## Overview

Chunks is an innovative English speaking practice application that provides real-time feedback and analysis to help users improve their pronunciation, fluency, and communication skills. The app combines advanced audio processing, face tracking, and AI-powered analysis to deliver personalized insights on your speaking performance.

## Features

- **Real-time Audio Analysis**: Advanced voice recognition and pronunciation assessment
- **Face Tracking**: Eye contact, hand movement, and facial expression analysis
- **Interactive Practice**: Engaging sentence-based exercises with immediate feedback
- **Progress Tracking**: Detailed analytics of your improvement over time
- **Cross-platform Support**: Works on web browsers and mobile devices (iOS/Android)
- **Voice Activity Detection (VAD)**: Intelligent detection of speech segments
- **Visual Feedback**: Waveform visualization and real-time audio level indicators

## Technologies Used

This project is built with:

- **Frontend**: React, TypeScript, Vite
- **UI Components**: shadcn/ui, Radix UI, Tailwind CSS
- **Animation**: Framer Motion
- **Audio Processing**: Deepgram SDK, TensorFlow.js, MediaPipe
- **Mobile Support**: Capacitor (for iOS and Android builds)
- **Database**: Supabase
- **State Management**: React Hooks, TanStack Query
- **Form Handling**: React Hook Form, Zod
- **Data Visualization**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or bun package manager

### Installation

1. Clone the repository:
```sh
git clone https://github.com/genshai11/chunks-ec-web-app-v0.git
cd chunks-ec-web-app-v0
```

2. Install dependencies:
```sh
npm install
# or
bun install
```

3. Set up environment variables:
Create a `.env` file in the root directory with the following variables:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_DEEPGRAM_API_KEY=your_deepgram_api_key
```

4. Start the development server:
```sh
npm run dev
# or
bun run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Building for Production

To create a production build:

```sh
npm run build
# or
bun run build
```

## Mobile Deployment

The app supports mobile platforms through Capacitor:

```sh
# Sync dependencies for mobile
npm run cap:sync

# Build for mobile
npm run build:mobile

# Open in Android Studio
npm run cap:android

# Open in Xcode
npm run cap:ios
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
