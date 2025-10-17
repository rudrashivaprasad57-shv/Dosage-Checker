import React from 'react';

interface DosageFormProps {
  userInput: string;
  setUserInput: React.Dispatch<React.SetStateAction<string>>;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const DosageForm: React.FC<DosageFormProps> = ({ userInput, setUserInput, onSubmit, isLoading }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <h2 className="text-2xl font-semibold text-slate-800 border-b-2 border-slate-300/70 pb-3 mb-6">Describe the Situation</h2>
      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-slate-700 mb-2">
          Please provide the patient's details (age, weight, conditions, allergies, other medications) and the specific drug and dosage you want to check.
        </label>
        <textarea
          id="prompt"
          name="prompt"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="e.g., I am a 45 year old male, 80kg, with high blood pressure taking Lisinopril. Can I take Ibuprofen 400mg for a headache?"
          rows={5}
          required
          className="w-full px-4 py-2 bg-white/50 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-150 ease-in-out"
        />
      </div>

      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : (
            'Check Dosage Safety'
          )}
        </button>
      </div>
    </form>
  );
};

export default DosageForm;