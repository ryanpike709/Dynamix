import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Dynamix Commissioning serves oil & gas, mining, LNG, petrochemical, and renewable energy sectors with specialized commissioning services.',
};

const industries = [
  {
    id: 'oil-gas',
    title: 'Oil & Gas',
    subtitle: 'Upstream, Midstream & Downstream',
    description: 'From offshore platforms to refineries, we deliver commissioning excellence across the entire oil & gas value chain. Our teams have extensive experience with complex hydrocarbon processing facilities.',
    stats: [
      { value: '200+', label: 'O&G Projects' },
      { value: '15', label: 'Countries' },
      { value: '$50B+', label: 'Asset Value' },
    ],
    capabilities: [
      'Offshore platform commissioning',
      'FPSO integration and startup',
      'Pipeline and terminal commissioning',
      'Refinery turnarounds and startups',
      'Gas processing facilities',
      'Storage tank farms',
    ],
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    id: 'lng',
    title: 'LNG',
    subtitle: 'Liquefaction & Regasification',
    description: 'Specialized expertise in LNG facility commissioning, from mega-train liquefaction plants to floating regasification units. Safety and precision are paramount in cryogenic operations.',
    stats: [
      { value: '25', label: 'LNG Projects' },
      { value: '150 MTPA', label: 'Capacity' },
      { value: '99.9%', label: 'Uptime' },
    ],
    capabilities: [
      'LNG train commissioning',
      'Cryogenic system startup',
      'FSRU commissioning',
      'LNG carrier systems',
      'Boil-off gas handling',
      'Storage tank commissioning',
    ],
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.893 13.393l-1.135-1.135a2.252 2.252 0 01-.421-.585l-1.08-2.16a.414.414 0 00-.663-.107.827.827 0 01-.812.21l-1.273-.363a.89.89 0 00-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 01-1.81 1.025 1.055 1.055 0 01-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 01-1.383-2.46l.007-.042a2.25 2.25 0 01.29-.787l.09-.15a2.25 2.25 0 012.37-1.048l1.178.236a1.125 1.125 0 001.302-.795l.208-.73a1.125 1.125 0 00-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 01-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 01-1.458-1.137l1.411-2.353a2.25 2.25 0 00.286-.76m11.928 9.869A9 9 0 008.965 3.525m11.928 9.868A9 9 0 118.965 3.525" />
      </svg>
    ),
  },
  {
    id: 'mining',
    title: 'Mining & Minerals',
    subtitle: 'Extraction to Processing',
    description: 'Commissioning expertise for mining operations from extraction systems to mineral processing plants. We understand the unique challenges of remote locations and harsh environments.',
    stats: [
      { value: '75+', label: 'Mining Projects' },
      { value: '5', label: 'Continents' },
      { value: '500 MW', label: 'Power Systems' },
    ],
    capabilities: [
      'Mineral processing plants',
      'Conveyor and material handling',
      'Crushing and grinding circuits',
      'Flotation and leaching systems',
      'Tailings management',
      'Mine infrastructure',
    ],
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    id: 'petrochemical',
    title: 'Petrochemical',
    subtitle: 'Chemical Processing',
    description: 'Complex chemical processing facility commissioning requiring deep technical knowledge and strict adherence to safety protocols. From ethylene crackers to polymer plants.',
    stats: [
      { value: '50+', label: 'Petchem Projects' },
      { value: '10M', label: 'Tons/Year' },
      { value: '0', label: 'LTI Record' },
    ],
    capabilities: [
      'Ethylene and olefins plants',
      'Polymer production facilities',
      'Aromatics and derivatives',
      'Fertilizer plants',
      'Specialty chemicals',
      'Catalyst handling systems',
    ],
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
  },
  {
    id: 'renewables',
    title: 'Renewable Energy',
    subtitle: 'Wind, Solar & Hydrogen',
    description: 'Supporting the energy transition with commissioning services for renewable energy projects. From utility-scale solar to green hydrogen facilities.',
    stats: [
      { value: '10 GW', label: 'Commissioned' },
      { value: '30+', label: 'Renewable Projects' },
      { value: '2023', label: 'Sector Entry' },
    ],
    capabilities: [
      'Solar PV farm commissioning',
      'Wind turbine integration',
      'Battery storage systems',
      'Green hydrogen plants',
      'Grid connection testing',
      'Hybrid power systems',
    ],
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
  {
    id: 'power',
    title: 'Power Generation',
    subtitle: 'Thermal & Combined Cycle',
    description: 'Commissioning services for power generation facilities including gas turbines, combined cycle plants, and cogeneration systems.',
    stats: [
      { value: '25 GW', label: 'Commissioned' },
      { value: '40+', label: 'Power Plants' },
      { value: '98%', label: 'First-Fire Success' },
    ],
    capabilities: [
      'Gas turbine commissioning',
      'Combined cycle plants',
      'HRSG commissioning',
      'Steam turbine integration',
      'Control system testing',
      'Grid synchronization',
    ],
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
];

export default function IndustriesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Industries We Serve
            </h1>
            <p className="text-xl text-white/90">
              Deep sector expertise delivering commissioning excellence across the energy and industrial landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry) => (
              <a
                key={industry.id}
                href={`#${industry.id}`}
                className="card p-6 bg-white hover:border-[var(--primary-blue)] border-2 border-transparent transition-all"
              >
                <div className="text-[var(--primary-blue)] mb-4">
                  {industry.icon}
                </div>
                <h3 className="text-xl font-bold text-[var(--gray-900)] mb-1">{industry.title}</h3>
                <p className="text-[var(--accent-orange)] text-sm font-medium mb-3">{industry.subtitle}</p>
                <p className="text-[var(--gray-600)] text-sm">{industry.description.substring(0, 100)}...</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Industry Sections */}
      {industries.map((industry, index) => (
        <section
          key={industry.id}
          id={industry.id}
          className={`section ${index % 2 === 0 ? 'bg-[var(--gray-50)]' : 'bg-white'}`}
        >
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="text-[var(--primary-blue)] mb-4">
                  {industry.icon}
                </div>
                <h2 className="text-3xl font-bold text-[var(--gray-900)] mb-2">{industry.title}</h2>
                <p className="text-[var(--accent-orange)] font-medium mb-4">{industry.subtitle}</p>
                <p className="text-lg text-[var(--gray-600)] mb-6">{industry.description}</p>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {industry.stats.map((stat, sIndex) => (
                    <div key={sIndex} className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <div className="text-2xl font-bold text-[var(--primary-blue)]">{stat.value}</div>
                      <div className="text-xs text-[var(--gray-500)]">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <h4 className="font-semibold text-[var(--gray-900)] mb-3">Key Capabilities</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {industry.capabilities.map((cap, cIndex) => (
                    <li key={cIndex} className="flex items-center gap-2 text-[var(--gray-700)]">
                      <svg className="w-4 h-4 text-[var(--teal)]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="aspect-square bg-gradient-to-br from-[var(--primary-blue)] to-[var(--teal)] rounded-2xl flex items-center justify-center">
                  <div className="text-white text-center p-8">
                    <div className="opacity-50 mb-4 flex justify-center">
                      {industry.icon}
                    </div>
                    <p className="text-2xl font-bold">{industry.title}</p>
                    <p className="text-white/80">{industry.subtitle}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Your Industry. Our Expertise.
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Whatever your sector, Dynamix has the experience and capability to deliver successful project commissioning.
          </p>
          <Link href="/contact" className="btn-primary text-lg px-8 py-4">
            Discuss Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
