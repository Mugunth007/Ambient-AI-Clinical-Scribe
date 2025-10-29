# Ambient AI Clinical Scribe

> An AI-powered clinical scribe that listens to doctor-patient conversations, transcribes them in real-time, and uses the Google Gemini API to extract and categorize key medical entities like symptoms, diagnoses, and medications.

This project is a web application designed to demonstrate the power of AI in a clinical setting. It leverages the browser's built-in Web Speech API for live transcription and the Gemini API for intelligent, structured data extraction.

## ✨ Features

-   **Real-Time Transcription**: Captures conversations directly from your microphone.
-   **AI-Powered Entity Extraction**: Uses the Gemini API with a defined JSON schema to intelligently identify and categorize symptoms, diagnoses, and medications.
-   **Clean & Responsive UI**: A modern, user-friendly interface built with React and Tailwind CSS.
-   **Loading & Error States**: Clear feedback for users during API calls and in case of errors.
-   **Cross-Browser Support**: Works in modern browsers that support the Web Speech API (e.g., Chrome, Edge).

## 🛠️ Tech Stack

-   **Frontend**: [React](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/)
-   **AI Model**: [Google Gemini API](https://ai.google.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Speech Recognition**: [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or later recommended)
-   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
-   A modern web browser like Google Chrome or Microsoft Edge.

### 1. Obtain a Gemini API Key

This application requires a Google Gemini API key to function.

1.  Go to [Google AI Studio](https://aistudio.google.com/).
2.  Sign in with your Google account.
3.  Click on **"Get API key"** and then **"Create API key in new project"**.
4.  Copy the generated API key. You will need it for the next step.

### 2. Installation & Configuration

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/ambient-ai-clinical-scribe.git
    cd ambient-ai-clinical-scribe
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    In a local development environment, you would create a file named `.env.local` in the project root and add your API key:
    ```
    API_KEY=YOUR_GEMINI_API_KEY_HERE
    ```
    Replace `YOUR_GEMINI_API_KEY_HERE` with the key you obtained from Google AI Studio. When deploying, configure this as an environment variable in your hosting provider's settings.

### 3. Running the Application

Once the installation is complete, you can run the development server:

```bash
npm run dev
```

Open the local development URL provided in your terminal (e.g., `http://localhost:5173`) in your browser to see the application.

## 🎤 How to Use

1.  **Open the Application**: Navigate to the application's URL in your browser.
2.  **Grant Microphone Access**: The browser will prompt you for permission to use your microphone. You must allow this for the app to work.
3.  **Start Scribing**: Click the **"Start Listening"** button. The button will change to a "Stop Listening" state, and the app will begin transcribing anything you say.
4.  **Conduct Conversation**: Speak clearly into your microphone. You will see the live transcript appear in the "Transcription" box.
5.  **Stop Scribing**: When the conversation is over, click the **"Stop Listening"** button.
6.  **Review Results**: The application will automatically send the final transcript to the Gemini API. Within a few moments, the extracted medical entities will be displayed in categorized sections for "Symptoms," "Diagnoses," and "Medications."

## 📂 Project Structure

```
.
├── public/               # Static assets
├── src/
│   ├── components/       # Reusable React components
│   │   ├── icons/        # SVG icon components
│   │   ├── ActionButton.tsx
│   │   ├── Loader.tsx
│   │   └── ResultsDisplay.tsx
│   ├── services/         # API interaction logic
│   │   └── geminiService.ts
│   ├── App.tsx           # Main application component
│   ├── index.tsx         # Application entry point
│   └── types.ts          # TypeScript type definitions
├── .env.local            # Local environment variables (API Key)
├── index.html            # Main HTML file
└── package.json          # Project dependencies and scripts
```

## ⚠️ Disclaimer

This is a demonstration application and is **not intended for actual clinical use**. It should not be used for making medical decisions. The accuracy of the transcription and entity extraction is dependent on the Web Speech API and the Gemini model and is not guaranteed.
