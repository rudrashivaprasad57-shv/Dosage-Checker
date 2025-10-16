import React from 'react';
import { DosageReport, RiskLevel } from '../types';

const getRiskLevelStyles = (riskLevel: RiskLevel) => {
  switch (riskLevel) {
    case RiskLevel.SAFE:
      return {
        bgColor: 'bg-emerald-500',
        textColor: 'text-white',
        highlightColor: 'text-emerald-100',
        emoji: '✅',
      };
    case RiskLevel.LOW_RISK:
      return {
        bgColor: 'bg-yellow-500',
        textColor: 'text-white',
        highlightColor: 'text-yellow-100',
        emoji: '🤔',
      };
    case RiskLevel.MODERATE_RISK:
       return {
        bgColor: 'bg-orange-500',
        textColor: 'text-white',
        highlightColor: 'text-orange-100',
        emoji: '⚠️',
      };
    case RiskLevel.HIGH_RISK:
      return {
        bgColor: 'bg-red-600',
        textColor: 'text-white',
        highlightColor: 'text-red-100',
        emoji: '🛑',
      };
    default:
      return {
        bgColor: 'bg-slate-500',
        textColor: 'text-white',
        highlightColor: 'text-slate-100',
        emoji: '❓',
      };
  }
};

const ReportSection: React.FC<{ title: string; children: React.ReactNode; icon: React.ReactNode }> = ({ title, children, icon }) => (
    <div className="bg-white/80 p-5 rounded-xl shadow-md border border-slate-200/80">
        <div className="flex items-center">
            <div className="flex-shrink-0 text-slate-500">{icon}</div>
            <h3 className="ml-3 text-xl font-semibold text-slate-800">{title}</h3>
        </div>
        <div className="mt-3 pl-9 text-slate-700 prose max-w-none prose-li:marker:text-emerald-500">
            {children}
        </div>
    </div>
);


const DosageReportDisplay: React.FC<{ report: DosageReport }> = ({ report }) => {
  const { riskLevel, assessment, recommendations, alternatives } = report;
  const styles = getRiskLevelStyles(riskLevel);

  return (
    <div className="bg-slate-50 rounded-2xl shadow-2xl overflow-hidden">
      <div className={`p-6 text-center ${styles.bgColor} ${styles.textColor}`}>
        <div className="text-6xl mb-2 animate-bounce">{styles.emoji}</div>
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
      </div>
    </div>
  );
};

export default DosageReportDisplay;