import React from 'react';
import { DosageReport, RiskLevel } from '../types';

const getRiskLevelStyles = (riskLevel: RiskLevel) => {
  switch (riskLevel) {
    case RiskLevel.SAFE:
      return {
        bgColor: 'bg-emerald-500',
        textColor: 'text-white',
        borderColor: 'border-emerald-600',
        emoji: '✅',
      };
    case RiskLevel.LOW_RISK:
      return {
        bgColor: 'bg-yellow-500',
        textColor: 'text-white',
        borderColor: 'border-yellow-600',
        emoji: '🤔',
      };
    case RiskLevel.MODERATE_RISK:
       return {
        bgColor: 'bg-orange-500',
        textColor: 'text-white',
        borderColor: 'border-orange-600',
        emoji: '⚠️',
      };
    case RiskLevel.HIGH_RISK:
      return {
        bgColor: 'bg-red-600',
        textColor: 'text-white',
        borderColor: 'border-red-700',
        emoji: '🛑',
      };
    default:
      return {
        bgColor: 'bg-slate-500',
        textColor: 'text-white',
        borderColor: 'border-slate-600',
        emoji: '❓',
      };
  }
};

const ReportSection: React.FC<{ title: string; children: React.ReactNode; icon: React.ReactNode }> = ({ title, children, icon }) => (
    <div className="bg-white/80 p-5 rounded-xl shadow-md border border-slate-200/80 break-inside-avoid">
        <div className="flex items-center">
            <div className="flex-shrink-0 text-slate-500">{icon}</div>
            <h3 className="ml-3 text-xl font-semibold text-slate-800">{title}</h3>
        </div>
        <div className="mt-3 pl-9 text-slate-700 prose max-w-none prose-li:marker:text-emerald-500 prose-a:text-emerald-600 hover:prose-a:text-emerald-700">
            {children}
        </div>
    </div>
);


const DosageReportDisplay: React.FC<{ report: DosageReport }> = ({ report }) => {
  const { riskLevel, assessment, recommendations, alternatives, potentialInteractions, sources } = report;
  const styles = getRiskLevelStyles(riskLevel);

  const handlePrint = () => {
    window.print();
  }

  return (
    <div className="bg-slate-50 rounded-2xl shadow-2xl overflow-hidden" id="report-content">
      <div className={`p-6 text-center ${styles.bgColor} ${styles.textColor} border-b-4 ${styles.borderColor}`}>
        <div className="text-6xl mb-2 print:hidden animate-bounce">{styles.emoji}</div>
        <h2 className="text-3xl font-bold">Report: {riskLevel}</h2>
      </div>

      <div className="p-6 md:p-8 space-y-6">
        <ReportSection 
            title="AI Assessment"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>}
        >
          <p>{assessment}</p>
        </ReportSection>

        <ReportSection
            title="Potential Interactions"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>}
        >
            <p>{potentialInteractions}</p>
        </ReportSection>

        <ReportSection 
            title="Recommendations"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>}
        >
          <p>{recommendations}</p>
        </ReportSection>
        
        {alternatives && alternatives.length > 0 && (
           <ReportSection 
                title="Potential Alternatives"
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5V4H4zm0 12h5v-5H4v5zm8-12v5h5V4h-5zm0 12h5v-5h-5v5z" />
                </svg>}
            >
             <ul className="list-disc pl-5 space-y-1">
                {alternatives.map((alt, index) => (
                    <li key={index}>{alt}</li>
                ))}
             </ul>
             <p className="text-sm mt-2 italic text-slate-500">Note: Please discuss these alternatives with your healthcare provider.</p>
           </ReportSection>
        )}

        {sources && sources.length > 0 && (
           <ReportSection 
                title="Cited Sources"
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>}
            >
             <ul className="list-disc pl-5 space-y-2">
                {sources.map((source, index) => (
                    <li key={index}>
                        <a href={source.uri} target="_blank" rel="noopener noreferrer" className="break-words">{source.title || source.uri}</a>
                    </li>
                ))}
             </ul>
             <p className="text-sm mt-2 italic text-slate-500">Note: Sources are provided by the AI and should be reviewed for accuracy.</p>
           </ReportSection>
        )}
      </div>
      <div className="p-6 bg-slate-100 border-t border-slate-200 flex justify-end print:hidden">
            <button
                onClick={handlePrint}
                className="inline-flex items-center justify-center px-6 py-2 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-slate-600 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-all duration-300"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm2-9V5a2 2 0 012-2h2a2 2 0 012 2v3m-4 7h4" /></svg>
                Print Report
            </button>
      </div>
    </div>
  );
};

export default DosageReportDisplay;