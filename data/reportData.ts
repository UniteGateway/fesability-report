
export interface KeyValueData {
  parameter: string;
  value: string;
}

export const projectOverview: KeyValueData[] = [
  { parameter: 'Project Type', value: 'Grid-Connected Rooftop Solar PV System' },
  { parameter: 'Capacity', value: '60 kW' },
  { parameter: 'Location', value: 'SRVS Industries, Balanagar' },
  { parameter: 'Type of Premises', value: 'Industrial Rooftop' },
  { parameter: 'Mode', value: 'CAPEX / RESCO (optional)' },
  { parameter: 'Average Operating Hours', value: '6–8 hours/day' },
  { parameter: 'Panel Brands', value: 'Waree / Vikram / Goldi' },
  { parameter: 'Inverter Type', value: '3-Phase String Inverters' },
  { parameter: 'Module Type', value: 'Mono PERC / Half-Cut Technology' },
  { parameter: 'Mounting Structure', value: 'Hot Dip Galvanized (HDG), Tilted' },
  { parameter: 'Expected Plant Life', value: '30 Years' },
];

export const energyGeneration: KeyValueData[] = [
  { parameter: 'Plant Capacity', value: '60 kW' },
  { parameter: 'Specific Generation', value: '4.5 – 5.0 kWh/kWp/day' },
  { parameter: 'Average Daily Generation', value: '~270 – 300 kWh/day' },
  { parameter: 'Average Monthly Generation', value: '~8,000 – 9,000 kWh/month' },
  { parameter: 'Average Annual Generation', value: '~96,000 – 1,05,000 kWh/year' },
  { parameter: 'CUF (Capacity Utilization Factor)', value: '~19%' },
  { parameter: 'Degradation', value: '0.7% per annum' },
];

export const spaceRequirement: KeyValueData[] = [
  { parameter: 'Space Required per kW', value: '90–100 sq. ft.' },
  { parameter: 'Total Roof Area Required', value: '~5,400 – 6,000 sq. ft.' },
  { parameter: 'Roof Type', value: 'RCC / Metal sheet' },
  { parameter: 'Orientation', value: 'South-facing preferred' },
  { parameter: 'Shading', value: 'Minimal shading required' },
];

export const systemComponents: KeyValueData[] = [
  { parameter: 'Solar PV Modules', value: 'Waree / Vikram / Goldi 550W Mono PERC' },
  { parameter: 'Inverters', value: '3-Phase String Inverter (60 kW / 2x30 kW)' },
  { parameter: 'Mounting Structure', value: 'Hot Dip Galvanized, adjustable tilt 10–15°' },
  { parameter: 'DC Cables', value: '4 sq.mm / 6 sq.mm, UV protected, XLPO' },
  { parameter: 'AC Cables', value: '10 sq.mm / 16 sq.mm copper cable' },
  { parameter: 'Earthing', value: 'Chemical earthing (Maintenance-free)' },
  { parameter: 'Lightning Arrester', value: 'Copper-based' },
  { parameter: 'Junction Boxes', value: 'IP65 / IP67 Protection' },
  { parameter: 'Monitoring System', value: 'Wi-Fi enabled inverter / Online Monitoring' },
  { parameter: 'Protections', value: 'DCDB, ACDB, SPD, MCB, MCCB, Fuses' },
];

export const warranties: KeyValueData[] = [
  { parameter: 'Product Warranty (Modules)', value: '12 Years' },
  { parameter: 'Performance Warranty', value: '25 Years (80% efficiency)' },
  { parameter: 'Inverter Warranty', value: '10 Years' },
  { parameter: 'AMC (Annual Maintenance)', value: 'FREE for 5 Years' },
  { parameter: 'Insurance Coverage', value: '1 Year Comprehensive Plant Insurance' },
  { parameter: 'Plant Cleaning', value: 'FREE for 1 Year (monthly)' },
];

export const technicalCompliance: string[] = [
  'Compliant with MNRE, DISCOM, and CEIG standards.',
  'Equipment certified to IEC/BIS norms.',
  'Fully Net Metering Compatible.',
  'Eligible under PM Surya Ghar Scheme and Telangana Solar Policy 2022.',
];

export const financialFeasibility: KeyValueData[] = [
  { parameter: 'System Capacity', value: '60 kW' },
  { parameter: 'Average EPC Cost', value: '₹42–46 per Wp' },
  { parameter: 'Estimated Project Cost', value: '₹25.2 – ₹27.6 Lakhs' },
  { parameter: 'Subsidy (if applicable)', value: 'Up to 25%' },
  { parameter: 'Net Investment after Subsidy', value: '₹20 – ₹22 Lakhs (approx.)' },
  { parameter: 'Annual Energy Savings (@ ₹8/unit)', value: '₹7.6 – ₹8.4 Lakhs/year' },
  { parameter: 'Payback Period', value: '2.5 – 3 years' },
  { parameter: 'Project Life', value: '30 years' },
  { parameter: 'IRR (Internal Rate of Return)', value: '~25–28%' },
];

export const benefits: string[] = [
  '30-Year System Life',
  '12-Year Product & 25-Year Performance Warranty',
  '10-Year Inverter Warranty',
  '5-Year Free AMC',
  '1-Year Plant Insurance + 1-Year Free Cleaning',
  'Transparent Monitoring through Online Dashboard',
  'Reduced CO₂ Emission ~80 tons/year',
  '40% Accelerated Depreciation Benefit',
  'Support for CEIG, DISCOM & Net-Metering Approval',
];

export const riskAnalysis: KeyValueData[] = [
  { parameter: 'Module Degradation', value: 'Tier-1 brands with 25-year warranty' },
  { parameter: 'Grid Downtime', value: 'Optional Hybrid / Battery System' },
  { parameter: 'Maintenance Negligence', value: '5-year AMC with regular inspection' },
  { parameter: 'Insurance', value: '1-year coverage for theft, fire, etc.' },
  { parameter: 'Technical Failure', value: 'Local service team + company support' },
];

export const executionSchedule: KeyValueData[] = [
  { parameter: 'Site Visit & Feasibility', value: '2 Days' },
  { parameter: 'Design & Engineering', value: '3 Days' },
  { parameter: 'Procurement', value: '7–10 Days' },
  { parameter: 'Installation & Commissioning', value: '10–12 Days' },
  { parameter: 'Net Metering & Testing', value: '7 Days' },
  { parameter: 'Total Duration', value: '~25–30 Days' },
];

export const environmentalImpact: KeyValueData[] = [
  { parameter: 'Annual Energy Generation', value: '1,00,000 kWh/year' },
  { parameter: 'CO₂ Offset', value: '80 tons/year' },
  { parameter: 'Trees Equivalent', value: '~3,600 trees planted annually' },
];

export const conclusion: string =
  'The 60 kW Rooftop Solar Power Project for SRVS Industries, Balanagar is technically sound, financially rewarding, and environmentally sustainable. With free AMC for 5 years, 1-year insurance, and free cleaning, the project ensures hassle-free operations and maximum savings for over 30 years.';
