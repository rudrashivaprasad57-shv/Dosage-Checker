import React from 'react';
import { UserInput } from '../types';

interface DosageFormProps {
  userInput: UserInput;
  setUserInput: React.Dispatch<React.SetStateAction<UserInput>>;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const InputField: React.FC<{
  id: keyof UserInput;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  type?: string;
  required?: boolean;
}> = ({ id, label, placeholder, value, onChange, type = 'text', required = false }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      id={id}
      name={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full px-4 py-2 bg-white/50 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-150 ease-in-out"
    />
  </div>
);

const TextAreaField: React.FC<{
  id: keyof UserInput;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}> = ({ id, label, placeholder, value, onChange }) => (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={3}
        className="w-full px-4 py-2 bg-white/50 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-150 ease-in-out"
      />
    </div>
);


const DosageForm: React.FC<DosageFormProps> = ({ userInput, setUserInput, onSubmit, isLoading }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUserInput(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <h2 className="text-2xl font-semibold text-slate-800 border-b-2 border-slate-300/70 pb-3 mb-6">Patient Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InputField id="age" label="Age (years)" placeholder="e.g., 35" value={userInput.age} onChange={handleChange} type="number" required />
        <InputField id="weight" label="Weight (kg)" placeholder="e.g., 70" value={userInput.weight} onChange={handleChange} type="number" required />
        <div>
          <label htmlFor="gender" className="block text-sm font-medium text-slate-700 mb-1">
            Gender <span className="text-red-500">*</span>
          </label>
          <select
            id="gender"
            name="gender"
            value={userInput.gender}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 bg-white/50 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-150 ease-in-out"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      <TextAreaField id="conditions" label="Pre-existing Medical Conditions" placeholder="e.g., Hypertension, Type 2 Diabetes" value={userInput.conditions} onChange={handleChange} />
      <TextAreaField id="allergies" label="Known Allergies" placeholder="e.g., Penicillin, Aspirin" value={userInput.allergies} onChange={handleChange} />
      
      <h2 className="text-2xl font-semibold text-slate-800 border-b-2 border-slate-300/70 pb-3 pt-4 mb-6">Medication Details</h2>
      <TextAreaField id="medications" label="Other Current Medications" placeholder="List all other medications you are currently taking." value={userInput.medications} onChange={handleChange} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField id="drugToCheck" label="Drug to Check" placeholder="e.g., Amoxicillin" value={userInput.drugToCheck} onChange={handleChange} required />
        <InputField id="dosage" label="Dosage" placeholder="e.g., 500mg twice daily" value={userInput.dosage} onChange={handleChange} required />
      </div>

      <div className="pt-6 flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24">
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