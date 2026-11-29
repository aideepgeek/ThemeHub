import { useNavigate } from 'react-router-dom';
import { ExternalLink, Github, Star, Calendar, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { platformLabels } from '@/data/themes';
import type { Theme } from '@/data/themes';
import { useFavorites } from '@/hooks/useFavorites';

interface ThemeCardProps {
  theme: Theme;
}

export function ThemeCard({ theme }: ThemeCardProps) {
  const navigate = useNavigate();
  const platform = platformLabels[theme.platform];
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(theme.id);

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
      month: 'short',
      day: 'numeric',
    });
  };

  const handleCardClick = () => {
    navigate(`/theme/${theme.id}`);
  };

  const handlePreviewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (theme.previewUrl) {
      window.open(theme.previewUrl, '_blank');
    }
  };

  const handleGithubClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(theme.githubUrl, '_blank');
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(theme.id);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-300 dark:border-slate-600 transition-all duration-300 cursor-pointer"
    >
      {/* Platform Badge */}
      <div className="absolute top-4 left-4 z-10">
        <Badge 
          className={`${platform.bgColor} ${platform.textColor} border ${platform.borderColor} font-medium text-xs px-2.5 py-1`}
        >
          {platform.label}
        </Badge>
      </div>

      {/* Favorite Toggle */}
      <button
        onClick={handleFavoriteClick}
        title={favorited ? 'Remove from favorites' : 'Save to favorites'}
        aria-label={favorited ? 'Remove from favorites' : 'Save to favorites'}
        aria-pressed={favorited}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full shadow-sm transition-all ${
          favorited
            ? 'bg-amber-400 text-white hover:bg-amber-500'
            : 'bg-white/90 text-slate-400 dark:text-slate-500 hover:text-amber-500 hover:bg-white dark:bg-slate-900'
        }`}
      >
        <Star className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
      </button>

      {/* Preview Image */}
      <div className="relative h-48 bg-gradient-to-br from-slate-100 dark:from-slate-800 to-slate-200 dark:to-slate-700 overflow-hidden">
        {theme.image ? (
          <img 
            src={theme.image} 
            alt={theme.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              // If image fails to load, show fallback
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : null}
        
        {/* Fallback content when no image or image fails */}
        <div className={`absolute inset-0 flex items-center justify-center ${theme.image ? 'hidden' : ''}`}>
          <div className="text-center">
            <div 
              className="w-16 h-16 mx-auto mb-3 rounded-2xl flex items-center justify-center text-2xl font-bold"
              style={{ 
                backgroundColor: platform.color + '15',
                color: platform.color 
              }}
            >
              {theme.name.charAt(0)}
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">{theme.name}</span>
          </div>
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          {theme.previewUrl && (
            <Button 
              size="sm" 
              variant="secondary"
              className="gap-2 bg-white/90 hover:bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              onClick={handlePreviewClick}
            >
              <ExternalLink className="w-4 h-4" />
              Preview
            </Button>
          )}
          <Button 
            size="sm"
            className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
            onClick={handleGithubClick}
          >
            <Github className="w-4 h-4" />
            View Code
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title & Stars */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-lg leading-tight group-hover:text-indigo-600 transition-colors">
            {theme.name}
          </h3>
          <div className="flex items-center gap-1 text-amber-500 shrink-0">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {formatStars(theme.stars)}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">
          {theme.description}
        </p>

        {/* Tags — click a tag to open its category page */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {theme.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/category/${tag}`);
              }}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium hover:bg-indigo-50 hover:text-indigo-700 cursor-pointer transition-colors"
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
          {theme.tags.length > 3 && (
            <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs">
              +{theme.tags.length - 3}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs">
            <Calendar className="w-3.5 h-3.5" />
            <span>Updated {formatDate(theme.lastUpdated)}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleGithubClick}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:text-slate-200 transition-colors"
              title="View on GitHub"
            >
              <Github className="w-4 h-4" />
            </button>
            {theme.previewUrl && (
              <button
                onClick={handlePreviewClick}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:text-slate-200 transition-colors"
                title="Live Preview"
              >
                <ExternalLink className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
