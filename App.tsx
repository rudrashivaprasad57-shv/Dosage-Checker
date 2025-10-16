import React, { useState, useCallback } from 'react';
import { UserInput, DosageReport } from './types';
import { generateDosageReport } from './services/geminiService';
import Header from './components/Header';
import Footer from './components/Footer';
import DosageForm from './components/DosageForm';
import DosageReportDisplay from './components/DosageReportDisplay';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [userInput, setUserInput] = useState<UserInput>({
    age: '',
    weight: '',
    gender: '',
    conditions: '',
    allergies: '',
    medications: '',
    drugToCheck: '',
    dosage: '',
  });
  const [report, setReport] = useState<DosageReport | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setReport(null);

    try {
      const generatedReport = await generateDosageReport(userInput);
      setReport(generatedReport);
    } catch (err) {
      console.error(err);
      setError('An error occurred while generating the report. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [userInput]);

  return (
    <div className="min-h-screen text-slate-800 antialiased">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              AI-Powered Dosage Safety Analysis
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              Instantly check medication dosage safety against patient health data for a smarter, safer approach to healthcare.
            </p>
            <p className="mt-4 text-sm text-amber-800 bg-amber-100/70 p-3 rounded-lg max-w-3xl mx-auto border border-amber-200">
              <span className="font-bold">Disclaimer:</span> This tool provides AI-driven analysis and is not a substitute for professional medical advice. Always consult a qualified healthcare provider for any health concerns or before making any decisions related to your health or treatment.
            </p>
          </div>

          <div className="glass-card p-6 md:p-8 rounded-2xl shadow-2xl">
            <DosageForm
              userInput={userInput}
              setUserInput={setUserInput}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </div>

          {isLoading && <LoadingSpinner />}
          {error && (
            <div className="mt-8 text-center p-4 bg-red-100 text-red-700 rounded-lg shadow-lg">
              {error}
            </div>

          )}
          {report && !isLoading && (
            <div className="mt-12 animate-fade-in">
              <DosageReportDisplay report={report} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;