import { useMemo, useState } from 'react';
import { ArrowLeft, Copy, Check, ExternalLink, Github, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Navbar } from '../sections/Navbar';
import { Footer } from '../sections/Footer';
import { platformLabels } from '@/data/themes';

const ISSUES_URL = 'https://github.com/aideepgeek/ThemeHub/issues/new';

export function SubmitTheme() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [platform, setPlatform] = useState<keyof typeof platformLabels>('jekyll');
  const [tags, setTags] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const issueUrl = useMemo(() => {
    if (!name.trim() || !githubUrl.trim() || !previewUrl.trim() || !description.trim()) {
      return '';
    }
    const title = `[Theme submission] ${name.trim()}`;
    const body = [
      '## Theme submission',
      '',
      `**Name:** ${name.trim()}`,
      `**GitHub:** ${githubUrl.trim()}`,
      `**Preview:** ${previewUrl.trim()}`,
      `**Platform:** ${platformLabels[platform].label}`,
      `**Tags:** ${tags.trim() || '-'}`,
      `**Description:** ${description.trim()}`,
      '',
      'Submitted via ThemeHub — please verify the GitHub repo and live preview before adding.',
    ].join('\n');
    const params = new URLSearchParams({ title, body });
    return `${ISSUES_URL}?${params.toString()}`;
  }, [name, githubUrl, previewUrl, platform, tags, description]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !githubUrl.trim() || !previewUrl.trim() || !description.trim()) {
      setError('Please fill in the theme name, GitHub URL, preview URL and description.');
      return;
    }
    if (!/^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(githubUrl.trim())) {
      setError('GitHub URL should look like https://github.com/owner/repo');
      return;
    }
    if (!/^https?:\/\/.+/.test(previewUrl.trim())) {
      setError('Preview URL should start with http:// or https://');
      return;
    }
    setError('');
    if (issueUrl) {
      window.open(issueUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopy = async () => {
    if (!issueUrl) return;
    try {
      await navigator.clipboard.writeText(issueUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — the link is shown below the form.
    }
  };

  return (
    <>
      <Navbar />
      <main className="relative mt-16 min-h-screen bg-slate-50 dark:bg-slate-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Button variant="ghost" className="gap-2 mb-6 -ml-2" onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4" />
            Back to Themes
          </Button>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Submit a Theme
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
            Found a great theme that is missing from ThemeHub? Fill in the form and
            we will open a pre-filled GitHub issue for review. Only themes with a
            working GitHub repository and a working live preview are added.
          </p>

          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-2">
              <Label htmlFor="theme-name">Theme name *</Label>
              <Input
                id="theme-name"
                placeholder="e.g. PaperMod"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="github-url">GitHub URL *</Label>
              <Input
                id="github-url"
                placeholder="https://github.com/owner/repo"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="preview-url">Live preview URL *</Label>
              <Input
                id="preview-url"
                placeholder="https://example.com/demo"
                value={previewUrl}
                onChange={(e) => setPreviewUrl(e.target.value)}
              />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                A working demo site — submissions without a live preview are not accepted.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="platform">Platform *</Label>
              <Select
                value={platform}
                onValueChange={(v) => setPlatform(v as keyof typeof platformLabels)}
              >
                <SelectTrigger id="platform" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(platformLabels).map(([value, { label }]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                placeholder="blog, minimal, dark (comma separated)"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">One-sentence description *</Label>
              <Textarea
                id="description"
                placeholder="What is this theme good for?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <Button type="submit" size="lg" className="gap-2" disabled={!issueUrl}>
                <Send className="w-4 h-4" />
                Submit via GitHub
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="gap-2"
                onClick={handleCopy}
                disabled={!issueUrl}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Link copied' : 'Copy issue link'}
              </Button>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 flex items-start gap-1.5">
              <Github className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Submitting opens a GitHub issue in a new tab — you will need a GitHub
                account. You can also open an issue directly at{' '}
                <a
                  href={ISSUES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:text-indigo-700 font-medium inline-flex items-center gap-0.5"
                >
                  aideepgeek/ThemeHub
                  <ExternalLink className="w-3 h-3" />
                </a>
                .
              </span>
            </p>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
