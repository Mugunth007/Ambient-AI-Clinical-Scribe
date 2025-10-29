import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CategorizedEntities } from './types';
import { extractMedicalEntities } from './services/geminiService';
import ActionButton from './components/ActionButton';
import ResultsDisplay from './components/ResultsDisplay';

// Check for SpeechRecognition API
// FIX: Cast window to any to access non-standard SpeechRecognition properties, resolving TS2339.
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const isSpeechRecognitionSupported = !!SpeechRecognition;

const App: React.FC = () => {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [entities, setEntities] = useState<CategorizedEntities | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // FIX: Use 'any' for the recognitionRef type as SpeechRecognition is a variable, not a type in this context, resolving TS2575.
  const recognitionRef = useRef<any | null>(null);

  const processTranscription = useCallback(async (text: string) => {
    if (!text.trim()) {
      setEntities(null);
      return;
    }
    setIsLoading(true);
    setError(null);
    setEntities(null);
    try {
      const result = await extractMedicalEntities(text);
      setEntities(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isSpeechRecognitionSupported) {
      setError("Speech recognition is not supported in this browser. Please try Chrome or Edge.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      let finalTranscript = '';
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }
      setTranscript(prev => prev + finalTranscript);
      setInterimTranscript(interim);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setError(`Speech recognition error: ${event.error}`);
      setIsListening(false);
    };
    
    recognition.onend = () => {
      if(isListening) {
         // If it stops unexpectedly, restart it.
         recognition.start();
      }
    }

    recognitionRef.current = recognition;
  }, [isListening]);
  
  const toggleListening = () => {
    const recognition = recognitionRef.current;
    if (!recognition) return;

    if (isListening) {
      recognition.stop();
      setIsListening(false);
      // Process the final transcript after stopping
      if(transcript.trim() || interimTranscript.trim()){
         processTranscription(transcript + interimTranscript);
      }
      setInterimTranscript('');
    } else {
      setTranscript('');
      setInterimTranscript('');
      setEntities(null);
      setError(null);
      recognition.start();
      setIsListening(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-200 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-sky-600 dark:text-sky-400">
            Ambient AI Clinical Scribe
          </h1>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
            Real-time transcription and medical entity extraction powered by Gemini.
          </p>
        </header>

        <main>
          <div className="flex flex-col items-center mb-8">
            <ActionButton 
              isListening={isListening} 
              isLoading={isLoading} 
              onClick={toggleListening}
              isSupported={isSpeechRecognitionSupported}
            />
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 mb-8 min-h-[150px]">
            <h2 className="text-xl font-semibold mb-3 text-slate-700 dark:text-slate-300">Transcription</h2>
            <p className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap">
              {transcript}
              <span className="text-slate-400 dark:text-slate-500">{interimTranscript}</span>
            </p>
            {(!transcript && !interimTranscript && !isListening) && (
              <p className="text-slate-400 dark:text-slate-500">
                Click "Start Listening" to begin transcribing a conversation.
              </p>
            )}
             {(isListening && !interimTranscript && !transcript) && (
              <p className="text-slate-400 dark:text-slate-500 animate-pulse">
                Listening...
              </p>
            )}
          </div>
          
          <ResultsDisplay
            entities={entities}
            isLoading={isLoading}
            error={error}
            hasTranscript={!!transcript.trim()}
          />

        </main>
        <footer className="text-center mt-12 text-sm text-slate-500 dark:text-slate-600">
          <p>&copy; {new Date().getFullYear()} AI Clinical Scribe. Built for demonstration purposes.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;