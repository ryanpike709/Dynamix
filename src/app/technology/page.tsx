import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Technology',
  description: 'Discover our proprietary commissioning management software platform with real-time tracking, analytics, and digital documentation.',
};

const features = [
  {
    title: 'Real-Time Dashboard',
    description: 'Monitor project progress with live updates on completion status, punch lists, and ITR tracking across all systems.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: 'Mobile Field App',
    description: 'Capture punch items, complete ITRs, and update progress directly from the field on any mobile device.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Document Management',
    description: 'Centralized repository for all commissioning documentation with version control and audit trails.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    ),
  },
  {
    title: 'Workflow Automation',
    description: 'Automated notifications, approvals, and escalations to keep projects moving without bottlenecks.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    title: 'Analytics & Reporting',
    description: 'Advanced analytics with customizable reports, trend analysis, and predictive insights.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
      </svg>
    ),
  },
  {
    title: 'Integration Ready',
    description: 'Connect with existing project management, ERP, and document control systems via API.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
  },
];

const benefits = [
  {
    stat: '40%',
    label: 'Faster Punch Closeout',
    description: 'Digital workflows and mobile capture accelerate punch list resolution.',
  },
  {
    stat: '99%',
    label: 'Documentation Accuracy',
    description: 'Automated validation and approval workflows ensure complete records.',
  },
  {
    stat: '60%',
    label: 'Reduced Admin Time',
    description: 'Automation eliminates manual data entry and report generation.',
  },
  {
    stat: 'Real-Time',
    label: 'Project Visibility',
    description: 'Instant access to project status from anywhere in the world.',
  },
];

const modules = [
  {
    name: 'Completion Management',
    items: ['MC/RFC tracking', 'System boundaries', 'Completion certificates', 'Subsystem rollup'],
  },
  {
    name: 'Punch Management',
    items: ['Digital capture', 'Photo markup', 'Priority tracking', 'Auto-assignment'],
  },
  {
    name: 'ITR Management',
    items: ['Template library', 'Digital sign-off', 'Witness scheduling', 'NCR tracking'],
  },
  {
    name: 'Turnover Management',
    items: ['Package assembly', 'Walk-down checklists', 'Handover certificates', 'Digital delivery'],
  },
];

export default function TechnologyPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full mb-6">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm font-medium">Proprietary Platform</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Digital-First Commissioning
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Our proprietary software platform transforms how commissioning projects are managed, delivering real-time visibility, automated workflows, and seamless documentation.
            </p>
            <Link href="/contact" className="btn-primary text-lg px-8 py-4">
              Request a Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-6">
                The Dynamix Platform
              </h2>
              <p className="text-lg text-[var(--gray-600)] mb-6">
                Purpose-built for commissioning management, our platform provides end-to-end digitalization of the commissioning process. From system boundaries to RFSU certification, every step is tracked, documented, and accessible in real-time.
              </p>
              <p className="text-lg text-[var(--gray-600)] mb-6">
                Developed by commissioning professionals for commissioning professionals, the platform reflects 15+ years of field experience and best practices from hundreds of successful projects.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-[var(--gray-700)]">
                  <svg className="w-5 h-5 text-[var(--teal)]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Cloud-based</span>
                </div>
                <div className="flex items-center gap-2 text-[var(--gray-700)]">
                  <svg className="w-5 h-5 text-[var(--teal)]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Offline capable</span>
                </div>
                <div className="flex items-center gap-2 text-[var(--gray-700)]">
                  <svg className="w-5 h-5 text-[var(--teal)]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Enterprise security</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-[var(--gray-100)] to-[var(--gray-200)] rounded-2xl border border-[var(--gray-200)] p-6">
                <div className="bg-white rounded-lg shadow-lg h-full p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-[var(--primary-blue)] rounded w-1/3" />
                    <div className="grid grid-cols-4 gap-2">
                      <div className="h-20 bg-[var(--gray-100)] rounded" />
                      <div className="h-20 bg-[var(--gray-100)] rounded" />
                      <div className="h-20 bg-[var(--gray-100)] rounded" />
                      <div className="h-20 bg-[var(--gray-100)] rounded" />
                    </div>
                    <div className="h-32 bg-[var(--gray-50)] rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section bg-[var(--gray-50)]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-4">
              Platform Features
            </h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              Comprehensive tools designed to streamline every aspect of commissioning management
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 bg-white">
                <div className="w-14 h-14 rounded-xl bg-[var(--primary-blue)]/10 flex items-center justify-center text-[var(--primary-blue)] mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-[var(--gray-900)] mb-2">{feature.title}</h3>
                <p className="text-[var(--gray-600)]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-4">
              Core Modules
            </h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              Modular design allows deployment of specific capabilities to match project needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module, index) => (
              <div key={index} className="card p-6 bg-[var(--gray-50)]">
                <h3 className="text-lg font-semibold text-[var(--gray-900)] mb-4 pb-4 border-b border-[var(--gray-200)]">
                  {module.name}
                </h3>
                <ul className="space-y-2">
                  {module.items.map((item, iIndex) => (
                    <li key={iIndex} className="flex items-center gap-2 text-[var(--gray-700)] text-sm">
                      <svg className="w-4 h-4 text-[var(--accent-orange)]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-[var(--gray-900)] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Proven Results
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Our technology delivers measurable improvements across commissioning projects
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6">
                <div className="text-4xl md:text-5xl font-bold text-[var(--accent-orange)] mb-2">
                  {benefit.stat}
                </div>
                <div className="text-lg font-semibold mb-2">{benefit.label}</div>
                <p className="text-white/70 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            See the Platform in Action
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schedule a personalized demo to see how our technology can transform your commissioning projects.
          </p>
          <Link href="/contact" className="btn-primary text-lg px-8 py-4">
            Request Demo
          </Link>
        </div>
      </section>
    </div>
  );
}
