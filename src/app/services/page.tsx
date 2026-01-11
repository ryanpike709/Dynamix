import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Comprehensive commissioning services including mechanical completion, pre-commissioning, systems turnover, RFSU certification, and more.',
};

const services = [
  {
    id: 'mechanical-completion',
    title: 'Mechanical Completion (MC) Management',
    description: 'Comprehensive oversight of the mechanical completion process ensuring all systems are built to specification and ready for commissioning activities.',
    features: [
      'MC scope definition and planning',
      'Subsystem and system boundary definition',
      'Construction punch list management',
      'MC certificate preparation and sign-off',
      'Integration with EPC contractor workflows',
      'Real-time progress tracking and reporting',
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    id: 'commissioning',
    title: 'Pre-Commissioning & Commissioning Execution',
    description: 'Expert execution of pre-commissioning and commissioning activities to bring your systems safely online and verify performance.',
    features: [
      'Commissioning procedure development',
      'Pre-commissioning testing (flushing, leak testing, etc.)',
      'Loop checking and instrument calibration',
      'System energization and startup',
      'Performance testing and verification',
      'Commissioning documentation and handover',
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 'systems-turnover',
    title: 'Systems Turnover & Handover Coordination',
    description: 'Structured handover coordination ensuring seamless transition from construction to operations with complete documentation.',
    features: [
      'Turnover package preparation',
      'System walk-down coordination',
      'As-built documentation verification',
      'Operations & maintenance training coordination',
      'Handover certificate management',
      'Digital turnover package delivery',
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
  {
    id: 'punch-list',
    title: 'Punch List Management & Closeout',
    description: 'Digital tracking and closeout of punch items with real-time reporting, analytics, and priority management.',
    features: [
      'Digital punch item capture (mobile/tablet)',
      'Photo documentation and markup',
      'Priority and category classification',
      'Assignment and workflow management',
      'Real-time status dashboards',
      'Automated closeout verification',
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'itr-tracking',
    title: 'Inspection Test Record (ITR) Tracking',
    description: 'Complete ITR management from creation to sign-off and archival, ensuring quality and compliance throughout.',
    features: [
      'ITR template library management',
      'Digital ITR completion and sign-off',
      'Third-party witness coordination',
      'Non-conformance tracking',
      'ITR status reporting and analytics',
      'Archival and retrieval system',
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: 'rfsu',
    title: 'RFSU Certification',
    description: 'Ready for Start-Up certification ensuring all safety, operational, and regulatory requirements are met before production.',
    features: [
      'RFSU checklist development',
      'Safety system verification',
      'Regulatory compliance confirmation',
      'Operations readiness assessment',
      'RFSU certificate preparation',
      'Start-up support coordination',
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    id: 'preservation',
    title: 'Preservation Management',
    description: 'Systematic preservation of equipment during construction to prevent damage and ensure equipment integrity at handover.',
    features: [
      'Preservation strategy development',
      'Equipment tagging and tracking',
      'Preservation activity scheduling',
      'Compliance verification and auditing',
      'Preservation status reporting',
      'Handover condition documentation',
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="text-xl text-white/90">
              Comprehensive commissioning management services designed to ensure seamless project handover from construction to operations.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-4">
              End-to-End Commissioning Solutions
            </h2>
            <p className="text-lg text-[var(--gray-600)] max-w-3xl mx-auto">
              From mechanical completion through RFSU certification, we provide the expertise and technology to deliver successful project handovers.
            </p>
          </div>
        </div>
      </section>

      {/* Individual Services */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`section ${index % 2 === 0 ? 'bg-[var(--gray-50)]' : 'bg-white'}`}
        >
          <div className="container mx-auto px-4">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="w-20 h-20 rounded-2xl bg-[var(--primary-blue)]/10 flex items-center justify-center text-[var(--primary-blue)] mb-6">
                  {service.icon}
                </div>
                <h2 className="text-3xl font-bold text-[var(--gray-900)] mb-4">
                  {service.title}
                </h2>
                <p className="text-lg text-[var(--gray-600)] mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-[var(--teal)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-[var(--gray-700)]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="aspect-[4/3] bg-gradient-to-br from-[var(--primary-blue)] to-[var(--teal)] rounded-2xl flex items-center justify-center p-8">
                  <div className="text-white text-center">
                    {service.icon}
                    <p className="mt-4 text-xl font-semibold">{service.title}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Process Section */}
      <section className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-4">
              Our Process
            </h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              A proven methodology that ensures consistent, high-quality results
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Assess', desc: 'Evaluate project requirements and develop tailored commissioning strategy' },
              { step: '02', title: 'Plan', desc: 'Create detailed execution plans, schedules, and resource allocation' },
              { step: '03', title: 'Execute', desc: 'Implement commissioning activities with real-time monitoring and control' },
              { step: '04', title: 'Handover', desc: 'Complete documentation, certification, and seamless transition to operations' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[var(--accent-orange)] text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-[var(--gray-900)] mb-2">{item.title}</h3>
                <p className="text-[var(--gray-600)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let&apos;s Discuss Your Project
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Contact us to learn how our commissioning services can benefit your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-lg px-8 py-4">
              Request a Quote
            </Link>
            <Link href="/projects" className="btn-secondary text-lg px-8 py-4">
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
