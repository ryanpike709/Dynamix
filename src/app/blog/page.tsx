import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog & News',
  description: 'Industry insights, company news, and thought leadership from Dynamix Commissioning experts.',
};

const featuredPost = {
  title: 'The Future of Digital Commissioning: AI and Machine Learning Applications',
  excerpt: 'Explore how artificial intelligence and machine learning are transforming commissioning management, from predictive analytics to automated punch list classification.',
  category: 'Technology',
  date: 'January 8, 2026',
  readTime: '8 min read',
  author: {
    name: 'Michael Torres',
    role: 'Chief Technology Officer',
  },
};

const posts = [
  {
    title: 'Best Practices for LNG Train Commissioning',
    excerpt: 'Key considerations and lessons learned from commissioning major LNG liquefaction trains across multiple continents.',
    category: 'Technical',
    date: 'January 5, 2026',
    readTime: '6 min read',
  },
  {
    title: 'Safety Culture in Commissioning: Building a Zero-Incident Team',
    excerpt: 'How to foster a safety-first mindset during the high-risk commissioning phase of industrial projects.',
    category: 'Safety',
    date: 'December 28, 2025',
    readTime: '5 min read',
  },
  {
    title: 'Dynamix Expands Operations to South America',
    excerpt: 'Announcing new regional offices in Chile and Brazil to support growing demand in mining and energy sectors.',
    category: 'Company News',
    date: 'December 20, 2025',
    readTime: '3 min read',
  },
  {
    title: 'Managing Punch Lists on Mega Projects',
    excerpt: 'Strategies for effectively managing thousands of punch items while maintaining project schedule.',
    category: 'Technical',
    date: 'December 15, 2025',
    readTime: '7 min read',
  },
  {
    title: 'The Role of Commissioning in Energy Transition Projects',
    excerpt: 'How commissioning expertise translates from traditional energy to renewable and hydrogen projects.',
    category: 'Industry',
    date: 'December 10, 2025',
    readTime: '6 min read',
  },
  {
    title: 'Q4 2025: Record Quarter for Project Completions',
    excerpt: 'Dynamix achieves milestone with successful handover of 15 major projects in a single quarter.',
    category: 'Company News',
    date: 'December 5, 2025',
    readTime: '4 min read',
  },
];

const categories = [
  'All',
  'Technical',
  'Safety',
  'Technology',
  'Company News',
  'Industry',
];

export default function BlogPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Blog & News
            </h1>
            <p className="text-xl text-white/90">
              Industry insights, technical best practices, and company updates from the Dynamix team.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="card overflow-hidden bg-[var(--gray-50)]">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-[4/3] lg:aspect-auto bg-gradient-to-br from-[var(--primary-blue)] to-[var(--teal)] flex items-center justify-center p-8">
                <div className="text-white text-center">
                  <svg className="w-24 h-24 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <p className="text-xl font-semibold">Featured Article</p>
                </div>
              </div>
              <div className="p-8 lg:p-12">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-[var(--accent-orange)] text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {featuredPost.category}
                  </span>
                  <span className="text-[var(--gray-500)] text-sm">{featuredPost.date}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-[var(--gray-900)] mb-4">
                  {featuredPost.title}
                </h2>
                <p className="text-lg text-[var(--gray-600)] mb-6">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--primary-blue)] flex items-center justify-center text-white font-semibold">
                      {featuredPost.author.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-medium text-[var(--gray-900)]">{featuredPost.author.name}</div>
                      <div className="text-sm text-[var(--gray-500)]">{featuredPost.author.role}</div>
                    </div>
                  </div>
                  <span className="text-sm text-[var(--gray-500)]">{featuredPost.readTime}</span>
                </div>
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 mt-6 text-[var(--primary-blue)] font-semibold hover:gap-4 transition-all"
                >
                  Read Article
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories & Posts */}
      <section className="section bg-[var(--gray-50)]">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  category === 'All'
                    ? 'bg-[var(--primary-blue)] text-white'
                    : 'bg-white text-[var(--gray-700)] hover:bg-[var(--gray-100)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <article key={index} className="card bg-white overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-[var(--gray-200)] to-[var(--gray-300)] flex items-center justify-center">
                  <svg className="w-16 h-16 text-[var(--gray-400)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-[var(--primary-blue)]/10 text-[var(--primary-blue)] text-xs font-semibold px-2 py-1 rounded">
                      {post.category}
                    </span>
                    <span className="text-[var(--gray-500)] text-xs">{post.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--gray-900)] mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-[var(--gray-600)] text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <Link
                      href="#"
                      className="text-[var(--primary-blue)] text-sm font-semibold hover:underline"
                    >
                      Read More
                    </Link>
                    <span className="text-xs text-[var(--gray-500)]">{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="btn-primary px-8 py-3">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest industry insights and company updates.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-[var(--gray-900)] outline-none focus:ring-2 focus:ring-[var(--accent-orange)]"
            />
            <button type="submit" className="btn-primary px-8 py-4 whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
