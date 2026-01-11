import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join the Dynamix Commissioning team. Explore career opportunities in commissioning management across the globe.',
};

const benefits = [
  {
    title: 'Global Opportunities',
    description: 'Work on exciting projects across six continents in the energy and industrial sectors.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Career Development',
    description: 'Structured training programs and clear career progression paths for all team members.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: 'Competitive Package',
    description: 'Industry-leading compensation including base salary, rotation premiums, and performance bonuses.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Safety First',
    description: 'Work for a company with an industry-leading safety record and zero-incident philosophy.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Work-Life Balance',
    description: 'Flexible rotation schedules and support for maintaining balance during project assignments.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Innovative Technology',
    description: 'Work with cutting-edge commissioning software and digital tools developed in-house.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const openPositions = [
  {
    title: 'Senior Commissioning Manager',
    location: 'Houston, TX / Project Sites',
    type: 'Full-time',
    department: 'Operations',
    description: 'Lead commissioning activities for major oil & gas projects. 15+ years experience required.',
  },
  {
    title: 'Commissioning Engineer - Electrical',
    location: 'Middle East',
    type: 'Full-time (Rotation)',
    department: 'Engineering',
    description: 'Execute electrical system commissioning activities. 8+ years experience in power systems.',
  },
  {
    title: 'Commissioning Engineer - Mechanical',
    location: 'Australia',
    type: 'Full-time (Rotation)',
    department: 'Engineering',
    description: 'Lead mechanical system commissioning for LNG project. Rotating equipment experience essential.',
  },
  {
    title: 'Systems Completion Coordinator',
    location: 'Singapore',
    type: 'Full-time',
    department: 'Operations',
    description: 'Coordinate systems turnover and handover activities. Strong organizational skills required.',
  },
  {
    title: 'Commissioning Planner',
    location: 'Calgary, Canada',
    type: 'Full-time',
    department: 'Planning',
    description: 'Develop and maintain commissioning schedules. Primavera P6 expertise essential.',
  },
  {
    title: 'Software Developer - Full Stack',
    location: 'Houston, TX (Hybrid)',
    type: 'Full-time',
    department: 'Technology',
    description: 'Develop features for our commissioning management platform. React/Node.js experience required.',
  },
  {
    title: 'HSE Advisor - Commissioning',
    location: 'Various Locations',
    type: 'Full-time (Rotation)',
    department: 'HSE',
    description: 'Provide HSE support during commissioning activities. NEBOSH certification required.',
  },
  {
    title: 'Document Controller',
    location: 'Perth, Australia',
    type: 'Full-time',
    department: 'Administration',
    description: 'Manage commissioning documentation and turnover packages. EDMS experience preferred.',
  },
];

const values = [
  'Safety is our top priority - no exceptions',
  'We invest in our people&apos;s growth',
  'Excellence in everything we do',
  'Collaborative team environment',
  'Innovation and continuous improvement',
  'Respect and integrity in all interactions',
];

export default function CareersPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Join Our Team
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Build your career with a global leader in commissioning services. We&apos;re always looking for talented professionals who share our passion for excellence and safety.
            </p>
            <a href="#positions" className="btn-primary text-lg px-8 py-4">
              View Open Positions
            </a>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-4">
              Why Join Dynamix?
            </h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              We offer more than just a job - we offer a career in a dynamic, growing industry
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="card p-6 bg-white">
                <div className="w-14 h-14 rounded-xl bg-[var(--primary-blue)]/10 flex items-center justify-center text-[var(--primary-blue)] mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-[var(--gray-900)] mb-2">{benefit.title}</h3>
                <p className="text-[var(--gray-600)]">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="section bg-[var(--gray-50)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-6">
                Our Culture
              </h2>
              <p className="text-lg text-[var(--gray-600)] mb-6">
                At Dynamix, we&apos;ve built a culture that values every team member and their contribution to our collective success. We believe in working hard, supporting each other, and celebrating our achievements together.
              </p>
              <ul className="space-y-3">
                {values.map((value, index) => (
                  <li key={index} className="flex items-center gap-3 text-[var(--gray-700)]">
                    <svg className="w-5 h-5 text-[var(--teal)]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span dangerouslySetInnerHTML={{ __html: value }} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-gradient-to-br from-[var(--primary-blue)] to-[var(--teal)] rounded-2xl flex items-center justify-center text-white p-4">
                <div className="text-center">
                  <div className="text-4xl font-bold">500+</div>
                  <div className="text-sm text-white/80">Team Members</div>
                </div>
              </div>
              <div className="aspect-square bg-[var(--accent-orange)] rounded-2xl flex items-center justify-center text-white p-4 mt-8">
                <div className="text-center">
                  <div className="text-4xl font-bold">25+</div>
                  <div className="text-sm text-white/80">Countries</div>
                </div>
              </div>
              <div className="aspect-square bg-[var(--teal)] rounded-2xl flex items-center justify-center text-white p-4 -mt-8">
                <div className="text-center">
                  <div className="text-4xl font-bold">15+</div>
                  <div className="text-sm text-white/80">Years</div>
                </div>
              </div>
              <div className="aspect-square bg-gradient-to-br from-[var(--gray-700)] to-[var(--gray-900)] rounded-2xl flex items-center justify-center text-white p-4">
                <div className="text-center">
                  <div className="text-4xl font-bold">40+</div>
                  <div className="text-sm text-white/80">Nationalities</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="positions" className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-4">
              Open Positions
            </h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              Explore current opportunities to join our team
            </p>
          </div>
          <div className="space-y-4">
            {openPositions.map((position, index) => (
              <div key={index} className="card p-6 bg-white hover:border-[var(--primary-blue)] border-2 border-transparent transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--gray-900)]">{position.title}</h3>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm">
                      <span className="flex items-center gap-1 text-[var(--gray-600)]">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {position.location}
                      </span>
                      <span className="flex items-center gap-1 text-[var(--gray-600)]">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {position.type}
                      </span>
                      <span className="flex items-center gap-1 text-[var(--accent-orange)] font-medium">
                        {position.department}
                      </span>
                    </div>
                    <p className="text-[var(--gray-600)] mt-2">{position.description}</p>
                  </div>
                  <Link
                    href="/contact"
                    className="btn-primary whitespace-nowrap"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* General Application CTA */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Don&apos;t See Your Perfect Role?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            We&apos;re always interested in hearing from talented professionals. Send us your resume and we&apos;ll keep you in mind for future opportunities.
          </p>
          <Link href="/contact" className="btn-primary text-lg px-8 py-4">
            Submit Your Resume
          </Link>
        </div>
      </section>
    </div>
  );
}
