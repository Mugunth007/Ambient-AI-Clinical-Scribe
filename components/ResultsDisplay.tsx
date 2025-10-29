import React from 'react';
import { CategorizedEntities } from '../types';
import { Loader } from './Loader';

interface ResultsDisplayProps {
  entities: CategorizedEntities | null;
  isLoading: boolean;
  error: string | null;
  hasTranscript: boolean;
}

const EntitySection: React.FC<{ title: string; items: string[] }> = ({ title, items }) => {
  if (items.length === 0) return null;

  return (
    <div>
      <h3 className="text-lg font-semibold text-sky-700 dark:text-sky-400 mb-2 border-b-2 border-sky-200 dark:border-sky-800 pb-1">{title}</h3>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="bg-slate-100 dark:bg-slate-700/50 rounded-md px-3 py-2 text-slate-700 dark:text-slate-300">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ entities, isLoading, error, hasTranscript }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-slate-800 rounded-xl shadow-lg min-h-[200px]">
        <Loader />
        <p className="mt-4 text-slate-500 dark:text-slate-400">Analyzing transcription...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-100 dark:bg-red-900/50 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 rounded-lg">
        <h3 className="font-bold">An Error Occurred</h3>
        <p>{error}</p>
      </div>
    );
  }
  
  if (!entities && !hasTranscript) {
     return null; // Don't show anything before the first transcription
  }

  if (!entities) {
    return (
      <div className="p-8 text-center bg-white dark:bg-slate-800 rounded-xl shadow-lg">
          <p className="text-slate-500 dark:text-slate-400">
            Extracted medical entities will appear here after the transcription is processed.
          </p>
      </div>
    );
  }
  
  const hasEntities = entities.symptoms.length > 0 || entities.diagnoses.length > 0 || entities.medications.length > 0;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold mb-4 text-slate-700 dark:text-slate-300">Extracted Entities</h2>
      {hasEntities ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <EntitySection title="Symptoms" items={entities.symptoms} />
          <EntitySection title="Diagnoses" items={entities.diagnoses} />
          <EntitySection title="Medications" items={entities.medications} />
        </div>
      ) : (
        <p className="text-slate-500 dark:text-slate-400 text-center py-4">
          No specific medical entities were identified in the transcription.
        </p>
      )}
    </div>
  );
};

export default ResultsDisplay;
