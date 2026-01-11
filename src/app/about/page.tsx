import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Dynamix Commissioning - our history, mission, leadership team, and company values driving industrial project excellence.',
};

const values = [
  {
    title: 'Safety First',
    description: 'Zero-incident philosophy guides every decision we make. Safety is not negotiable.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Excellence',
    description: 'We deliver beyond expectations, setting new standards in commissioning management.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: 'Innovation',
    description: 'Digital-first approach with proprietary technology driving efficiency and transparency.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: 'Integrity',
    description: 'Transparent communication and honest partnerships with all stakeholders.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: 'Collaboration',
    description: 'Working as an extension of your team for seamless project delivery.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'Results-Driven',
    description: 'Focused on measurable outcomes that deliver value for our clients.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

const leadership = [
  {
    name: 'James Mitchell',
    role: 'Chief Executive Officer',
    bio: '25+ years in oil & gas commissioning. Former VP at major EPC contractor.',
  },
  {
    name: 'Sarah Chen',
    role: 'Chief Operations Officer',
    bio: 'Led commissioning for $10B+ mega-projects across Asia-Pacific region.',
  },
  {
    name: 'Michael Torres',
    role: 'Chief Technology Officer',
    bio: 'Pioneer in digital commissioning solutions. 15 years software development.',
  },
  {
    name: 'Emma Williams',
    role: 'VP of Safety & Quality',
    bio: 'Former HSE Director. Zero-incident record across 200+ projects.',
  },
];

const milestones = [
  { year: '2009', event: 'Company founded in Houston, Texas' },
  { year: '2012', event: 'First LNG commissioning project in Australia' },
  { year: '2015', event: 'Launched proprietary commissioning software' },
  { year: '2018', event: 'Expanded to Middle East and Asia operations' },
  { year: '2020', event: 'Commissioned 100th major project' },
  { year: '2023', event: 'Entered renewable energy sector' },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About Dynamix Commissioning
            </h1>
            <p className="text-xl text-white/90">
              For over 15 years, we&apos;ve been delivering world-class commissioning services to the energy and industrial sectors. Our mission is to ensure seamless project handovers that maximize safety and operational readiness.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="card p-8 border-l-4 border-[var(--primary-blue)]">
              <h2 className="text-2xl font-bold text-[var(--gray-900)] mb-4">Our Mission</h2>
              <p className="text-[var(--gray-600)] text-lg">
                To deliver exceptional commissioning management services that enable our clients to transition from construction to operations safely, efficiently, and on schedule. We bridge the gap between building and operating world-class industrial facilities.
              </p>
            </div>
            <div className="card p-8 border-l-4 border-[var(--teal)]">
              <h2 className="text-2xl font-bold text-[var(--gray-900)] mb-4">Our Vision</h2>
              <p className="text-[var(--gray-600)] text-lg">
                To be the global leader in commissioning services, recognized for our unwavering commitment to safety, innovative technology solutions, and delivering projects that exceed expectations across all industrial sectors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company History Timeline */}
      <section className="section bg-[var(--gray-50)]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-4">Our Journey</h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              From a small consulting firm to a global commissioning leader
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[var(--primary-blue)]/20 transform md:-translate-x-1/2" />
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center mb-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'} pl-12 md:pl-0`}>
                    <div className="card p-4 bg-white">
                      <div className="text-[var(--accent-orange)] font-bold text-lg mb-1">{milestone.year}</div>
                      <div className="text-[var(--gray-700)]">{milestone.event}</div>
                    </div>
                  </div>
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-[var(--primary-blue)] rounded-full transform -translate-x-1/2 border-4 border-white" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-4">Our Values</h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div key={index} className="card p-6 bg-white">
                <div className="w-14 h-14 rounded-xl bg-[var(--primary-blue)]/10 flex items-center justify-center text-[var(--primary-blue)] mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-[var(--gray-900)] mb-2">{value.title}</h3>
                <p className="text-[var(--gray-600)]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section id="team" className="section bg-[var(--gray-50)]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--gray-900)] mb-4">Leadership Team</h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              Experienced professionals driving our success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader, index) => (
              <div key={index} className="card p-6 bg-white text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[var(--primary-blue)] to-[var(--teal)] mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {leader.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[var(--gray-900)]">{leader.name}</h3>
                <p className="text-[var(--accent-orange)] text-sm font-medium mb-2">{leader.role}</p>
                <p className="text-[var(--gray-600)] text-sm">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join the hundreds of companies who trust Dynamix for their commissioning needs.
          </p>
          <Link href="/contact" className="btn-primary text-lg px-8 py-4">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
