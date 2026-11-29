import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeCard } from '@/components/ThemeCard';
import { themes, platformLabels, tagOptions } from '@/data/themes';
import { Navbar } from '../sections/Navbar';
import { Footer } from '../sections/Footer';

export const tagDescriptions: Record<string, string> = {
  blog: 'Themes built for blogging — personal blogs, journals and long-form writing.',
  portfolio: 'Themes for portfolios and personal sites — show your work, projects and resume.',
  documentation: 'Documentation themes for docs sites, knowledge bases and help centers.',
  resume: 'Resume and CV themes — a one-page site for your experience and skills.',
  minimal: 'Minimal themes — clean layouts, quiet typography, nothing in the way.',
  modern: 'Modern themes with a fresh, contemporary look.',
  responsive: 'Responsive themes that look great on phones, tablets and desktops.',
  clean: 'Clean themes with uncluttered layouts and a focus on readability.',
  dark: 'Themes with a dark mode or a dark-first design.',
  personal: 'Personal site themes for blogs, about pages and homepages.',
  business: 'Business and marketing themes for landing pages, agencies and SaaS.',
  magazine: 'Magazine-style themes with featured posts and editorial layouts.',
  fast: 'Fast, lightweight themes that load quickly.',
  elegant: 'Elegant themes with refined typography and polished details.',
  customizable: 'Highly customizable themes with rich options and configuration.',
  'feature-rich': 'Feature-packed themes with search, comments, widgets and more.',
  'material-design': "Material Design themes built with Google's design language.",
  tailwind: 'Themes built with Tailwind CSS.',
  widgets: 'Themes with rich sidebar widgets and content components.',
  starter: 'Starter themes and boilerplates to build your own site on.',
  academic: 'Academic themes for researchers, publications and course sites.',
  landing: 'Landing page themes for products, startups and campaigns.',
  diary: 'Diary and journal themes with timeline layouts.',
  simple: 'Simple themes — easy to set up, easy to read.',
};

function titleCase(tag: string) {
  return tag
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function CategoryPage() {
  const { tag } = useParams<{ tag: string }>();
  const navigate = useNavigate();

  const matched = tag ? themes.filter((t) => t.tags.includes(tag)) : [];
  const sorted = [...matched].sort((a, b) => b.stars - a.stars);
  const isKnownTag = tag !== undefined && tagOptions.includes(tag);

  if (!tag || !isKnownTag || matched.length === 0) {
    return (
      <>
        <Navbar />
        <main className="relative mt-16 min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">Category not found</h1>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              There is no category called “{tag ?? ''}” on ThemeHub.
            </p>
            <Button onClick={() => navigate('/')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const platformCounts = Object.keys(platformLabels).map((p) => ({
    platform: p,
    label: platformLabels[p as keyof typeof platformLabels].label,
    count: matched.filter((t) => t.platform === p).length,
  })).filter((c) => c.count > 0);

  const otherTags = tagOptions.filter((t) => t !== tag && themes.some((th) => th.tags.includes(t)));

  return (
    <>
      <Navbar />
      <main className="relative mt-16 min-h-screen bg-slate-50 dark:bg-slate-950">
        {/* Header */}
        <section className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Button variant="ghost" className="gap-2 mb-6 -ml-2" onClick={() => navigate('/')}>
              <ArrowLeft className="w-4 h-4" />
              All Themes
            </Button>
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium">
                <Tag className="w-4 h-4" />
                Category
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {matched.length} theme{matched.length === 1 ? '' : 's'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              {titleCase(tag)} Themes
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mb-6">
              {tagDescriptions[tag] ?? `Themes tagged “${tag}” on ThemeHub.`}
            </p>
            <div className="flex flex-wrap gap-2">
              {platformCounts.map(({ platform, label, count }) => (
                <span
                  key={platform}
                  className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium"
                >
                  {label} · {count}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Themes */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sorted.map((theme) => (
                <ThemeCard key={theme.id} theme={theme} />
              ))}
            </div>

            {/* Other categories */}
            <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">Browse other categories</h2>
              <div className="flex flex-wrap gap-2">
                {otherTags.map((t) => (
                  <Link
                    key={t}
                    to={`/category/${t}`}
                    className="px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium hover:border-indigo-300 hover:text-indigo-700 transition-colors"
                  >
                    {titleCase(t)} ({themes.filter((th) => th.tags.includes(t)).length})
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
