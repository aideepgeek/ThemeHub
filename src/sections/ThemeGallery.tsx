import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Star, LayoutGrid, List, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ThemeCard } from '@/components/ThemeCard';
import { Pagination } from '@/components/Pagination';
import { themes, platformLabels, sortOptions, tagOptions } from '@/data/themes';
import { useFavorites } from '@/hooks/useFavorites';

const ITEMS_PER_PAGE = 12;

export function ThemeGallery() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>('stars-desc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const { favorites } = useFavorites();

  const platforms = [
    { value: 'all', label: 'All Platforms', count: themes.length },
    { value: 'jekyll', label: 'Jekyll', count: themes.filter(t => t.platform === 'jekyll').length },
    { value: 'hugo', label: 'Hugo', count: themes.filter(t => t.platform === 'hugo').length },
    { value: 'hexo', label: 'Hexo', count: themes.filter(t => t.platform === 'hexo').length },
    { value: 'astro', label: 'Astro', count: themes.filter(t => t.platform === 'astro').length },
  ];

  // Tag counts across all themes, and the two tag groups (tagOptions lists
  // the 10 use-case tags first, then the style tags).
  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    tagOptions.forEach((tag) => { counts[tag] = 0; });
    themes.forEach((theme) =>
      theme.tags.forEach((tag) => { if (counts[tag] !== undefined) counts[tag]++; })
    );
    return counts;
  }, []);
  const useCaseTags = tagOptions.slice(0, 10);
  const styleTags = tagOptions.slice(10);

  const filteredThemes = useMemo(() => {
    let result = [...themes];

    // Filter by favorites
    if (showFavoritesOnly) {
      result = result.filter((theme) => favorites.includes(theme.id));
    }

    // Filter by platform
    if (selectedPlatform !== 'all') {
      result = result.filter((theme) => theme.platform === selectedPlatform);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (theme) =>
          theme.name.toLowerCase().includes(query) ||
          theme.description.toLowerCase().includes(query) ||
          theme.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Filter by tags
    if (selectedTags.length > 0) {
      result = result.filter((theme) =>
        selectedTags.some((tag) => theme.tags.includes(tag))
      );
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'stars-desc':
          return b.stars - a.stars;
        case 'stars-asc':
          return a.stars - b.stars;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'updated-desc':
          return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
        case 'updated-asc':
          return new Date(a.lastUpdated).getTime() - new Date(b.lastUpdated).getTime();
        default:
          return 0;
      }
    });

    return result;
  }, [selectedPlatform, searchQuery, selectedTags, sortBy, showFavoritesOnly, favorites]);

  // Pagination
  const totalPages = Math.ceil(filteredThemes.length / ITEMS_PER_PAGE);
  const paginatedThemes = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredThemes.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredThemes, currentPage]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedPlatform('all');
    setSelectedTags([]);
    setSortBy('stars-desc');
    setShowFavoritesOnly(false);
    setCurrentPage(1);
  };

  const handlePlatformChange = (platform: string) => {
    setSelectedPlatform(platform);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const hasActiveFilters = searchQuery || selectedPlatform !== 'all' || selectedTags.length > 0 || showFavoritesOnly;

  return (
    <section id="themes" className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Browse Themes
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Discover the perfect theme for your GitHub Pages site.
            Filter by platform and tag, sort by popularity, and preview before you choose.
          </p>
        </div>

        {/* Controls Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
              <Input
                placeholder="Search themes, tags, or descriptions..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10 h-11"
              />
            </div>

            {/* Platform Tabs (Desktop) */}
            <div className="hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              {platforms.map((platform) => (
                <button
                  key={platform.value}
                  onClick={() => handlePlatformChange(platform.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedPlatform === platform.value
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {platform.label}
                  <span className="ml-2 text-xs text-slate-400 dark:text-slate-500">{platform.count}</span>
                </button>
              ))}
            </div>

            {/* Sort & View Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setShowFavoritesOnly((prev) => !prev); setCurrentPage(1); }}
                aria-pressed={showFavoritesOnly}
                title="Show only your favorited themes"
                className={`h-11 px-3 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 border transition-all ${
                  showFavoritesOnly
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 dark:bg-slate-950'
                }`}
              >
                <Star className={`w-4 h-4 ${showFavoritesOnly ? 'fill-current' : ''}`} />
                My Favorites
                <span className="text-xs opacity-70">{favorites.length}</span>
              </button>
              <Select value={sortBy} onValueChange={handleSortChange}>
                <SelectTrigger className="w-[160px] h-11">
                  <Star className="w-4 h-4 mr-2 text-slate-400 dark:text-slate-500" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 rounded-lg transition-all ${
                    viewMode === 'grid'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2.5 rounded-lg transition-all ${
                    viewMode === 'list'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              <Button
                variant="outline"
                size="icon"
                title={showFilters ? 'Hide tag filters' : 'Show tag filters'}
                className={`h-11 w-11 ${showFilters ? 'bg-slate-100 dark:bg-slate-800' : ''}`}
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Mobile Platform Select */}
          <div className="lg:hidden mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap gap-2">
              {platforms.map((platform) => (
                <button
                  key={platform.value}
                  onClick={() => handlePlatformChange(platform.value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    selectedPlatform === platform.value
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-transparent'
                  }`}
                >
                  {platform.label}
                  <span className="ml-1.5 text-xs opacity-60">{platform.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tag Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Use case:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {useCaseTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      aria-pressed={selectedTags.includes(tag)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        selectedTags.includes(tag)
                          ? 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-transparent hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {tag}
                      <span className="ml-1.5 text-xs opacity-60">{tagCounts[tag]}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Style:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {styleTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      aria-pressed={selectedTags.includes(tag)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        selectedTags.includes(tag)
                          ? 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-transparent hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {tag}
                      <span className="ml-1.5 text-xs opacity-60">{tagCounts[tag]}</span>
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pick one or more tags — a theme matches if it has any of them. Or browse a category page:{' '}
                {tagOptions.map((tag, i) => (
                  <span key={tag}>
                    {i > 0 && ' · '}
                    <Link to={`/category/${tag}`} className="text-indigo-600 hover:text-indigo-700 font-medium">
                      {tag}
                    </Link>
                  </span>
                ))}
              </p>
            </div>
          )}

          {/* Active Filters */}
          {hasActiveFilters && (
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <span className="text-sm text-slate-500 dark:text-slate-400">Active filters:</span>
              <div className="flex flex-wrap gap-2">
                {showFavoritesOnly && (
                  <Badge
                    variant="secondary"
                    className="gap-1 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700"
                    onClick={() => setShowFavoritesOnly(false)}
                  >
                    My Favorites
                    <X className="w-3 h-3" />
                  </Badge>
                )}
                {selectedPlatform !== 'all' && (
                  <Badge 
                    variant="secondary" 
                    className="gap-1 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700"
                    onClick={() => setSelectedPlatform('all')}
                  >
                    {platformLabels[selectedPlatform as keyof typeof platformLabels]?.label}
                    <X className="w-3 h-3" />
                  </Badge>
                )}
                {selectedTags.map((tag) => (
                  <Badge 
                    key={tag}
                    variant="secondary" 
                    className="gap-1 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700"
                    onClick={() => toggleTag(tag)}
                  >
                    {tag}
                    <X className="w-3 h-3" />
                  </Badge>
                ))}
                {searchQuery && (
                  <Badge 
                    variant="secondary" 
                    className="gap-1 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700"
                    onClick={() => setSearchQuery('')}
                  >
                    Search: {searchQuery}
                    <X className="w-3 h-3" />
                  </Badge>
                )}
              </div>
              <button
                onClick={clearFilters}
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium ml-auto"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-slate-600 dark:text-slate-300">
            Showing <span className="font-semibold text-slate-900 dark:text-slate-100">{paginatedThemes.length}</span> of{' '}
            <span className="font-semibold text-slate-900 dark:text-slate-100">{filteredThemes.length}</span> themes
          </p>
          {totalPages > 1 && (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Page {currentPage} of {totalPages}
            </p>
          )}
        </div>

        {/* Themes Grid */}
        {filteredThemes.length > 0 ? (
          <>
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1'
            }`}>
              {paginatedThemes.map((theme) => (
                <ThemeCard key={theme.id} theme={theme} />
              ))}
            </div>
            
            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <Search className="w-8 h-8 text-slate-400 dark:text-slate-500" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
              No themes found
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              {showFavoritesOnly && favorites.length === 0
                ? 'You have no favorites yet — tap the star on any theme to save it here.'
                : 'Try adjusting your filters or search query'}
            </p>
            <Button onClick={clearFilters} variant="outline">
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
