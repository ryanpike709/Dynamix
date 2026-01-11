import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects & Case Studies',
  description: 'Explore our portfolio of successful commissioning projects across oil & gas, mining, LNG, and renewable energy sectors.',
};

const projects = [
  {
    title: 'Offshore Gas Platform Complex',
    location: 'North Sea, UK',
    industry: 'Oil & Gas',
    value: '$2.5B',
    duration: '18 months',
    description: 'Complete commissioning management for three interconnected offshore platforms including living quarters, process facilities, and export systems.',
    metrics: [
      { label: 'Systems Commissioned', value: '450+' },
      { label: 'Punch Items Closed', value: '12,500' },
      { label: 'ITRs Completed', value: '8,200' },
      { label: 'Safety Record', value: '0 LTI' },
    ],
    highlights: [
      'First gas achieved 2 weeks ahead of schedule',
      'Integrated commissioning with 4 EPC contractors',
      'Remote operations center support',
    ],
  },
  {
    title: 'LNG Export Terminal',
    location: 'Western Australia',
    industry: 'LNG',
    value: '$8B',
    duration: '24 months',
    description: 'Commissioning services for a two-train LNG export facility including cryogenic systems, marine loading, and associated utilities.',
    metrics: [
      { label: 'LNG Capacity', value: '10 MTPA' },
      { label: 'Systems Turned Over', value: '1,200' },
      { label: 'Documentation Pages', value: '150,000' },
      { label: 'Peak Workforce', value: '250' },
    ],
    highlights: [
      'Train 1 LNG production ahead of target',
      'Digital turnover package delivery',
      'Seamless construction-to-operations transition',
    ],
  },
  {
    title: 'Copper Concentrator Plant',
    location: 'Chile',
    industry: 'Mining',
    value: '$1.8B',
    duration: '14 months',
    description: 'Complete mechanical completion and commissioning of a 100,000 TPD copper concentrator including crushing, grinding, and flotation circuits.',
    metrics: [
      { label: 'Processing Capacity', value: '100K TPD' },
      { label: 'Equipment Items', value: '2,500' },
      { label: 'Commissioning Activities', value: '4,500' },
      { label: 'First Ore', value: 'On Schedule' },
    ],
    highlights: [
      'High-altitude remote location (4,000m)',
      'Bilingual team deployment',
      'Integration with existing mine operations',
    ],
  },
  {
    title: 'Petrochemical Complex Expansion',
    location: 'Saudi Arabia',
    industry: 'Petrochemical',
    value: '$3.2B',
    duration: '20 months',
    description: 'Brownfield expansion commissioning for ethylene cracker and polymer units within an operating petrochemical complex.',
    metrics: [
      { label: 'Ethylene Capacity', value: '1.5 MTPA' },
      { label: 'Tie-in Points', value: '850' },
      { label: 'Preservation Items', value: '15,000' },
      { label: 'No Unplanned Shutdowns', value: 'Yes' },
    ],
    highlights: [
      'Zero impact to existing operations',
      'Hot tie-in coordination',
      'Catalyst loading and startup support',
    ],
  },
  {
    title: 'Combined Cycle Power Plant',
    location: 'United States',
    industry: 'Power',
    value: '$850M',
    duration: '12 months',
    description: 'Full commissioning of 1,200 MW combined cycle power plant including two gas turbines, HRSGs, and steam turbine.',
    metrics: [
      { label: 'Capacity', value: '1,200 MW' },
      { label: 'First Fire to COD', value: '45 days' },
      { label: 'Performance Tests', value: '100% pass' },
      { label: 'Grid Sync', value: 'First attempt' },
    ],
    highlights: [
      'OEM coordination for gas turbine commissioning',
      'Emissions compliance testing',
      'Grid code compliance verification',
    ],
  },
  {
    title: 'Utility-Scale Solar Farm',
    location: 'Queensland, Australia',
    industry: 'Renewables',
    value: '$450M',
    duration: '8 months',
    description: 'Commissioning management for 500 MW solar PV facility including inverters, substation, and BESS integration.',
    metrics: [
      { label: 'Capacity', value: '500 MW' },
      { label: 'Solar Panels', value: '1.2M' },
      { label: 'Inverter Stations', value: '125' },
      { label: 'Grid Connection', value: 'On time' },
    ],
    highlights: [
      'Battery storage system integration',
      'Remote monitoring setup',
      'AEMO compliance testing',
    ],
  },
];

const stats = [
  { value: '500+', label: 'Projects Completed' },
  { value: '$100B+', label: 'Total Project Value' },
  { value: '25GW', label: 'Power Capacity' },
  { value: '50,000+', label: 'Systems Commissioned' },
];

export default function ProjectsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Projects & Case Studies
            </h1>
            <p className="text-xl text-white/90">
              Explore our track record of successful commissioning projects delivered across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 -mt-8 relative z-20">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[var(--primary-blue)] mb-2">
                  {stat.value}
                </div>
                <div className="text-[var(--gray-600)] text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section bg-[var(--gray-50)]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              A selection of our most impactful commissioning engagements
            </p>
          </div>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <div key={index} className="card bg-white overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-3">
                  {/* Project Image Placeholder */}
                  <div className="bg-gradient-to-br from-[var(--primary-blue)] to-[var(--teal)] p-8 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl font-bold mb-2">{project.value}</div>
                      <div className="text-white/80">{project.industry}</div>
                      <div className="mt-4 text-sm text-white/60">{project.location}</div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="lg:col-span-2 p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-[var(--gray-900)]">{project.title}</h3>
                        <p className="text-[var(--accent-orange)] font-medium">{project.location}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-[var(--gray-500)]">Duration</div>
                        <div className="font-semibold text-[var(--gray-900)]">{project.duration}</div>
                      </div>
                    </div>

                    <p className="text-[var(--gray-600)] mb-6">{project.description}</p>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      {project.metrics.map((metric, mIndex) => (
                        <div key={mIndex} className="bg-[var(--gray-50)] rounded-lg p-3 text-center">
                          <div className="text-xl font-bold text-[var(--primary-blue)]">{metric.value}</div>
                          <div className="text-xs text-[var(--gray-500)]">{metric.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Highlights */}
                    <div>
                      <h4 className="font-semibold text-[var(--gray-900)] mb-2">Key Achievements</h4>
                      <ul className="space-y-1">
                        {project.highlights.map((highlight, hIndex) => (
                          <li key={hIndex} className="flex items-center gap-2 text-[var(--gray-700)] text-sm">
                            <svg className="w-4 h-4 text-[var(--teal)]" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Breakdown */}
      <section className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-4">
              Project Distribution
            </h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              Our experience spans across multiple industries and geographies
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { industry: 'Oil & Gas', percent: '40%', projects: '200+' },
              { industry: 'LNG', percent: '15%', projects: '25' },
              { industry: 'Mining', percent: '15%', projects: '75+' },
              { industry: 'Petrochemical', percent: '12%', projects: '50+' },
              { industry: 'Power', percent: '10%', projects: '40+' },
              { industry: 'Renewables', percent: '8%', projects: '30+' },
            ].map((item, index) => (
              <div key={index} className="card p-4 bg-[var(--gray-50)] text-center">
                <div className="text-2xl font-bold text-[var(--primary-blue)] mb-1">{item.percent}</div>
                <div className="font-medium text-[var(--gray-900)] text-sm">{item.industry}</div>
                <div className="text-xs text-[var(--gray-500)]">{item.projects} projects</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let&apos;s Add Your Project to Our Portfolio
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Contact us to discuss how Dynamix can deliver successful commissioning for your next project.
          </p>
          <Link href="/contact" className="btn-primary text-lg px-8 py-4">
            Start the Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
