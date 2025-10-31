import React, { useRef, useState } from 'react';
import { SectionCard } from './components/SectionCard';
import {
  projectOverview,
  energyGeneration,
  spaceRequirement,
  systemComponents,
  warranties,
  technicalCompliance,
  financialFeasibility,
  benefits,
  riskAnalysis,
  executionSchedule,
  environmentalImpact,
  conclusion,
} from './data/reportData';
import {
  ClipboardListIcon,
  SunIcon,
  RulerIcon,
  CogIcon,
  ShieldCheckIcon,
  BadgeCheckIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  CalendarIcon,
  GlobeAltIcon,
  InformationCircleIcon,
  DownloadIcon,
} from './components/Icons';

// Declare types for window-injected libraries
declare const html2canvas: any;
declare const jspdf: any;


const App: React.FC = () => {
  const reportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPdf = async () => {
    if (!reportRef.current || isExporting) return;
  
    setIsExporting(true);
  
    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2, // Higher scale for better quality
        useCORS: true, // Needed for external images
        windowWidth: reportRef.current.scrollWidth,
        windowHeight: reportRef.current.scrollHeight,
      });
  
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jspdf.jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: 'a4',
        hotfixes: ['px_scaling'],
      });
  
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgProps = pdf.getImageProperties(imgData);
      const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      let heightLeft = imgHeight;
      let position = 0;
  
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;
  
      while (heightLeft > 0) {
        position -= pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;
      }
  
      pdf.save('Unite-Solar-Feasibility-Report.pdf');
    } catch (error) {
      console.error("Failed to export PDF:", error);
      alert("An error occurred while exporting the report to PDF. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };
  
  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans ${isExporting ? 'pdf-export-mode' : ''}`}>
      <div ref={reportRef}>
        <header className="relative">
          <div className="absolute inset-0">
            <img
              src="https://source.unsplash.com/1600x900/?solar,panels,rooftop,industry"
              alt="Solar panels on an industrial rooftop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-solar-blue-800 bg-opacity-70"></div>
          </div>
          <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center text-white">
            <div className='flex justify-center items-center gap-4'>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Unite Solar Feasibility Report
              </h1>
              <button
                onClick={handleExportPdf}
                disabled={isExporting}
                className="bg-solar-gold-500 hover:bg-solar-gold-600 text-white font-bold p-3 rounded-full shadow-lg transition-transform transform hover:scale-110 disabled:bg-gray-400 disabled:cursor-not-allowed"
                aria-label="Export as PDF"
              >
                {isExporting ? (
                  <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <DownloadIcon className="h-6 w-6" />
                )}
              </button>
            </div>
            <p className="mt-6 text-xl max-w-3xl mx-auto">
              A Comprehensive Analysis for a 60 kW Grid-Connected Rooftop Solar PV System for SRVS Industries, Balanagar.
            </p>
          </div>
        </header>

        <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            
            <SectionCard title="Project Overview" icon={<ClipboardListIcon />}>
              <DataTable data={projectOverview} />
              <img 
                src="https://source.unsplash.com/400x300/?solar,energy,engineers,on,roof"
                alt="Solar energy engineers on roof"
                className="mt-4 rounded-lg w-full h-auto object-cover"
              />
            </SectionCard>

            <SectionCard title="Energy Generation Estimate" icon={<SunIcon />}>
              <DataTable data={energyGeneration} />
            </SectionCard>

            <SectionCard title="Space Requirement" icon={<RulerIcon />}>
              <DataTable data={spaceRequirement} />
            </SectionCard>

            <SectionCard title="Financial Feasibility" icon={<CurrencyDollarIcon />} className="md:col-span-2 lg:col-span-1">
              <DataTable data={financialFeasibility} />
            </SectionCard>
            
            <SectionCard title="Environmental Impact" icon={<GlobeAltIcon />}>
              <DataTable data={environmentalImpact} />
            </SectionCard>

            <SectionCard title="Benefits" icon={<CheckCircleIcon />} className="md:col-span-1 lg:col-span-1">
              <ul className="space-y-3">
                {benefits.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard title="System Components" icon={<CogIcon />} className="md:col-span-2">
              <DataTable data={systemComponents} />
              <img 
                src="https://source.unsplash.com/800x400/?solar,power,installation,panels"
                alt="Solar power installation panels"
                className="mt-4 rounded-lg w-full h-auto object-cover"
              />
            </SectionCard>
            
            <SectionCard title="Warranties & Services" icon={<ShieldCheckIcon />}>
              <DataTable data={warranties} />
            </SectionCard>
            
            <SectionCard title="Risk Analysis" icon={<ExclamationTriangleIcon />}>
              <DataTable data={riskAnalysis} />
            </SectionCard>
            
            <SectionCard title="Execution Schedule" icon={<CalendarIcon />}>
              <DataTable data={executionSchedule} />
            </SectionCard>
            
            <SectionCard title="Technical Compliance" icon={<BadgeCheckIcon />} className="md:col-span-3 lg:col-span-3">
              <ul className="space-y-3 list-disc list-inside">
                {technicalCompliance.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard title="Conclusion" icon={<InformationCircleIcon />} className="md:col-span-3 lg:col-span-3">
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{conclusion}</p>
            </SectionCard>

          </div>
        </main>

        <footer className="bg-white dark:bg-gray-800 mt-12">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-500 dark:text-gray-400">
            <p>&copy; {new Date().getFullYear()} Unite Solar. All rights reserved.</p>
            <p className="text-sm mt-1">Generated by Advanced Feasibility Analysis System</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

interface DataTableProps {
  data: { parameter: string; value: string }[];
}

const DataTable: React.FC<DataTableProps> = ({ data }) => (
  <div className="flow-root">
    <ul className="-my-4 divide-y divide-gray-200 dark:divide-gray-700">
      {data.map((item) => (
        <li key={item.parameter} className="flex items-center justify-between py-4">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.parameter}</p>
          <p className="text-sm font-semibold text-solar-blue-700 dark:text-solar-gold-400 text-right">{item.value}</p>
        </li>
      ))}
    </ul>
  </div>
);


export default App;