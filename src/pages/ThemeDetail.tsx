import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Github, 
  ExternalLink, 
  Star, 
  Calendar, 
  Tag, 
  Check,
  Sparkles,
  Globe,
  Copy,
  Scale,
  User,
  Rocket
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { themes, platformLabels } from '@/data/themes';
import { Navbar } from '../sections/Navbar';
import { Footer } from '../sections/Footer';
import { useFavorites } from '@/hooks/useFavorites';

export function ThemeDetail() {
  const { themeId } = useParams<{ themeId: string }>();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [installCopied, setInstallCopied] = useState(false);

  const theme = themes.find(t => t.id === themeId);

  const handleCopyInstall = async () => {
    if (!theme?.install) return;
    try {
      await navigator.clipboard.writeText(theme.install);
      setInstallCopied(true);
      window.setTimeout(() => setInstallCopied(false), 2000);
    } catch {
      // Clipboard unavailable — the command is visible in the code block.
    }
  };
  
  if (!theme) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">Theme not found</h1>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const platform = platformLabels[theme.platform];
  
  const formatStars = (stars: number) => {
    if (stars >= 1000) {
      return `${(stars / 1000).toFixed(1)}k`;
    }
    return stars.toString();
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <><Navbar />
    <main className="relative mt-16">

      {/* Hero Section */}
      <section className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
            {/* Left: Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Badge 
                  className={`${platform.bgColor} ${platform.textColor} border ${platform.borderColor} font-medium`}
                >
                  {platform.label}
                </Badge>
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {formatStars(theme.stars)} stars
                  </span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                {theme.name}
              </h1>
              
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 max-w-2xl">
                {theme.longDescription || theme.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                {theme.tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/category/${tag}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    {tag}
                  </Link>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-8">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>Last updated {formatDate(theme.lastUpdated)}</span>
                </div>
                {theme.author && (
                  <a
                    href={`https://github.com/${theme.author}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    <User className="w-4 h-4" />
                    <span>by {theme.author}</span>
                  </a>
                )}
                {theme.license && (
                  <div className="flex items-center gap-1.5">
                    <Scale className="w-4 h-4" />
                    <span>{theme.license} license</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  variant={isFavorite(theme.id) ? 'default' : 'outline'}
                  className="gap-2"
                  onClick={() => toggleFavorite(theme.id)}
                  aria-pressed={isFavorite(theme.id)}
                >
                  <Star className={`w-5 h-5 ${isFavorite(theme.id) ? 'fill-current' : ''}`} />
                  {isFavorite(theme.id) ? 'Saved to Favorites' : 'Save to Favorites'}
                </Button>
                <a
                  href={theme.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="gap-2 bg-slate-900 hover:bg-slate-800">
                    <Github className="w-5 h-5" />
                    View on GitHub
                  </Button>
                </a>
                {theme.previewUrl && (
                  <a
                    href="#preview"
                    rel="noopener noreferrer"
                  >
                    <Button size="lg" variant="outline" className="gap-2">
                      <Globe className="w-5 h-5" />
                      Live Preview
                    </Button>
                  </a>
                )}
                  <a
                    href="#related"
                    rel="noopener noreferrer"
                  >
                    <Button size="lg" variant="outline" className="gap-2">
                      <Sparkles className="w-5 h-5" />
                      Similar Themes
                    </Button>
                  </a>
              </div>

              {/* Deploy buttons — these take the user off-site to Netlify/Vercel
                  to create a new site from this theme's repository. */}
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <span className="text-sm text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                  <Rocket className="w-4 h-4" />
                  Deploy this theme:
                </span>
                <a
                  href={`https://app.netlify.com/start/deploy?repository=${encodeURIComponent(theme.githubUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="gap-2">
                    Deploy to Netlify
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>
                <a
                  href={`https://vercel.com/new/clone?repository-url=${encodeURIComponent(theme.githubUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="gap-2">
                    Deploy to Vercel
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>
              </div>
            </div>

            {/* Right: Preview Image */}
            {theme.image ? (
              <div className="lg:w-[400px] shrink-0">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700">
                  <img 
                    src={theme.image} 
                    alt={theme.name}
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
              </div>
            ) : (
              <div className="lg:w-[400px] shrink-0">
                <div 
                  className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700 h-[250px] flex items-center justify-center"
                  style={{ backgroundColor: platform.color + '10' }}
                >
                  <div className="text-center">
                    <div 
                      className="w-20 h-20 mx-auto mb-3 rounded-2xl flex items-center justify-center text-3xl font-bold"
                      style={{ 
                        backgroundColor: platform.color + '20',
                        color: platform.color 
                      }}
                    >
                      {theme.name.charAt(0)}
                    </div>
                    <span className="text-slate-500 dark:text-slate-400 font-medium">{theme.name}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      {theme.features && theme.features.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-8">Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {theme.features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-slate-700 dark:text-slate-200">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Install Section */}
      {theme.install && (
        <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              {theme.platform === 'jekyll' ? 'Install — add to _config.yml' : 'Install'}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              {theme.platform === 'jekyll'
                ? 'Add this line to your Jekyll site’s _config.yml to use the theme via GitHub Pages.'
                : theme.platform === 'astro'
                  ? 'Create a new Astro project from this theme template.'
                  : 'Clone the theme into your site’s themes folder.'}
            </p>
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-900">
              <div className="flex items-center justify-between px-4 py-3">
                <code className="text-sm text-slate-100 break-all">{theme.install}</code>
                <button
                  onClick={handleCopyInstall}
                  className="ml-4 shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors"
                  title="Copy install command"
                >
                  {installCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {installCopied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Full Preview Section */}
      {theme.previewUrl && (
        <section id="preview" className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Live Preview</h2>
              <a
                href={theme.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-700 font-medium inline-flex items-center gap-1"
              >
                Open in new tab
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg bg-slate-100 dark:bg-slate-800">
              <div className="bg-slate-800 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-slate-700 rounded-md px-3 py-1.5 text-sm text-slate-300 truncate">
                    {theme.previewUrl}
                  </div>
                </div>
              </div>
              <iframe
                src={theme.previewUrl}
                className="w-full h-[600px] bg-white dark:bg-slate-900"
                title={`${theme.name} Preview`}
                sandbox="allow-same-origin allow-scripts"
              />
            </div>
          </div>
        </section>
      )}

      {/* Related Themes */}
      <section id="related" className="py-16 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-8">Similar Themes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {themes
              .filter(t => t.platform === theme.platform && t.id !== theme.id)
              .slice(0, 4)
              .map(relatedTheme => (
                <button
                  key={relatedTheme.id}
                  onClick={() => navigate(`/theme/${relatedTheme.id}`)}
                  className="text-left group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg hover:border-slate-300 dark:border-slate-600 transition-all"
                >
                  <div className="h-32 bg-gradient-to-br from-slate-100 dark:from-slate-800 to-slate-200 dark:to-slate-700 flex items-center justify-center">
                    {relatedTheme.image ? (
                      <img 
                        src={relatedTheme.image} 
                        alt={relatedTheme.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold"
                        style={{ 
                          backgroundColor: platform.color + '15',
                          color: platform.color 
                        }}
                      >
                        {relatedTheme.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 transition-colors">
                      {relatedTheme.name}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                      {relatedTheme.description}
                    </p>
                  </div>
                </button>
              ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
    </>
  );
}
