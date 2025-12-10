import React, { useState, useEffect, useCallback } from 'react';
import { GhostPost, GhostResponse, LanguageFilter, ViewMode } from './types';
import { fetchPosts } from './services/ghostService';
import { Search, X, Loader2, Share2, Download, Heart, Menu, User, ChevronDown, Filter, SlidersHorizontal, Upload } from 'lucide-react';
import { BulkUploadModal } from './components/BulkUploadModal';
import { FullPageQuoteView } from './components/FullPageQuoteView';

// --- Components ---

const Header = ({
  onOpenSettings,
  onOpenBulkUpload,
  searchQuery,
  setSearchQuery
}: {
  onOpenSettings: () => void;
  onOpenBulkUpload: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}) => (
  <header className="sticky top-0 z-50 bg-white shadow-sm">
    <div className="container mx-auto">
      <div className="h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-md group-hover:shadow-lg transition-all" style={{ fontFamily: 'serif' }}>
            शु
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-700 bg-clip-text text-transparent leading-none">Shubhasya</h1>
            <p className="text-xs text-amber-700 italic">Words of Goodness</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors">Home</a>
          <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors">Collections</a>
          <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors">Daily Wisdom</a>
          <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors">About</a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenBulkUpload}
            className="hidden md:flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-600 text-white rounded-lg font-medium hover:from-amber-600 hover:to-yellow-700 transition-all shadow-md"
          >
            <Upload size={18} />
            <span>Bulk Upload</span>
          </button>
          <button
            onClick={onOpenSettings}
            className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors"
          >
            <SlidersHorizontal size={18} />
            <span>Settings</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors shadow-md hover:shadow-lg">
            <User size={18} />
            <span className="hidden md:inline">Sign In</span>
          </button>
          <button className="md:hidden p-2 text-gray-700 hover:text-red-600">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </div>
  </header>
);

const Hero = ({
  setFilter,
  searchQuery,
  setSearchQuery,
  onSearch
}: {
  setFilter: (f: LanguageFilter) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSearch: () => void;
}) => {
  const [activeTab, setActiveTab] = useState<LanguageFilter>(LanguageFilter.ALL);

  const handleFilter = (f: LanguageFilter) => {
    setActiveTab(f);
    setFilter(f);
  };

  return (
    <div className="bg-gray-50 border-b border-gray-200 mt-6">
      <div className="container mx-auto py-10">
        {/* Search Bar - Prominent */}
        <div className="max-w-3xl mx-auto mb-6">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-14 pr-4 py-3.5 border border-gray-300 rounded-lg text-base bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
              placeholder="Search the largest collection of Indian images"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && onSearch()}
            />
          </div>
        </div>

        {/* Category Info - Similar to ImagesBazaar */}
        <div className="text-center">
          <p className="text-sm text-gray-700 mb-3">
            <span className="font-semibold">1,00,000+ Images For</span> "Without People Concepts" <span className="font-semibold">&gt;&gt; View All"</span>
          </p>

          {/* Language Filter Chips - Minimal */}
          <div className="flex flex-wrap justify-center gap-2">
            {Object.values(LanguageFilter)
              .filter(lang => lang === LanguageFilter.TELUGU || lang === LanguageFilter.ENGLISH || lang === LanguageFilter.ALL)
              .map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleFilter(lang)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${activeTab === lang
                    ? 'bg-black text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
                    }`}
                >
                  {lang}
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const QuoteCard: React.FC<{ post: GhostPost; onClick: () => void; isExpanded?: boolean }> = ({ post, onClick, isExpanded = false }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = post.html;
  const cleanText = tempDiv.textContent || tempDiv.innerText || "";

  const isTelugu = post.tags?.some(t => t.name.toLowerCase() === 'telugu');
  const isHindi = post.tags?.some(t => t.name.toLowerCase() === 'hindi');

  return (
    <div
      className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Image Container - Square Aspect Ratio */}
      <div className="relative w-full aspect-square overflow-hidden bg-gray-100">
        <img
          src={post.feature_image || `https://picsum.photos/seed/${post.uuid}/800/800`}
          alt={post.title}
          className={`w-full h-full object-cover transition-all duration-500 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            } ${isHovered ? 'scale-110' : 'scale-100'}`}
          onLoad={() => setIsLoaded(true)}
          loading="lazy"
        />
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 size={32} className="animate-spin text-gray-400" />
          </div>
        )}

        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-black/60 transition-opacity duration-300 flex items-center justify-center gap-4 ${isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
          <button className="p-3 bg-white/90 rounded-full text-gray-900 hover:bg-white hover:scale-110 transition-all shadow-lg">
            <Download size={20} />
          </button>
          <button className="p-3 bg-white/90 rounded-full text-gray-900 hover:bg-white hover:scale-110 transition-all shadow-lg">
            <Share2 size={20} />
          </button>
          <button className="p-3 bg-white/90 rounded-full text-gray-900 hover:bg-white hover:scale-110 transition-all shadow-lg">
            <Heart size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className={`text-base font-medium text-gray-900 line-clamp-2 mb-2 ${isTelugu ? 'font-telugu' : isHindi ? 'font-hindi' : ''
          }`}>
          {cleanText.length < 100 ? cleanText : post.title}
        </h3>
        <div className="flex items-center justify-between text-sm">
          <div className="flex flex-wrap gap-1.5">
            {post.tags?.slice(0, 2).map(tag => (
              <span key={tag.id} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                {tag.name}
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-400">
            {new Date(post.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>
    </div>
  );
};

const FilterSidebar = ({
  isOpen,
  onClose,
  selectedLanguages,
  setSelectedLanguages,
  selectedCategories,
  setSelectedCategories
}: {
  isOpen: boolean;
  onClose: () => void;
  selectedLanguages: string[];
  setSelectedLanguages: (langs: string[]) => void;
  selectedCategories: string[];
  setSelectedCategories: (cats: string[]) => void;
}) => {
  const languages = ['Telugu', 'Hindi', 'Tamil', 'English', 'Kannada', 'Malayalam'];
  const categories = ['Motivation', 'Life', 'Love', 'Nature', 'Success', 'Wisdom', 'Peace'];

  const toggleLanguage = (lang: string) => {
    setSelectedLanguages(
      selectedLanguages.includes(lang)
        ? selectedLanguages.filter(l => l !== lang)
        : [...selectedLanguages, lang]
    );
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories(
      selectedCategories.includes(cat)
        ? selectedCategories.filter(c => c !== cat)
        : [...selectedCategories, cat]
    );
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className={`fixed lg:sticky top-0 left-0 h-screen lg:h-auto w-80 bg-white shadow-xl lg:shadow-none z-50 overflow-y-auto transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Filter size={20} />
              Filters
            </h2>
            <button onClick={onClose} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
              <X size={20} />
            </button>
          </div>

          {/* Languages */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">Languages</h3>
            <div className="space-y-2">
              {languages.map(lang => (
                <label key={lang} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedLanguages.includes(lang)}
                    onChange={() => toggleLanguage(lang)}
                    className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                  />
                  <span className="text-gray-700 group-hover:text-red-600 transition-colors">{lang}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                  />
                  <span className="text-gray-700 group-hover:text-red-600 transition-colors">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setSelectedLanguages([]);
              setSelectedCategories([]);
            }}
            className="w-full py-2.5 px-4 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:border-red-600 hover:text-red-600 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </>
  );
};

const SettingsModal = ({
  isOpen,
  onClose,
  config,
  onSave
}: {
  isOpen: boolean;
  onClose: () => void;
  config: { url: string; key: string; adminKey: string };
  onSave: (c: { url: string; key: string; adminKey: string }) => void;
}) => {
  const [localConfig, setLocalConfig] = useState(config);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Ghost CMS Settings</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ghost URL</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
              placeholder="http://localhost:2368"
              value={localConfig.url}
              onChange={e => setLocalConfig({ ...localConfig, url: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Content API Key</label>
            <input
              type="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
              placeholder="Your Content API key"
              value={localConfig.key}
              onChange={e => setLocalConfig({ ...localConfig, key: e.target.value })}
            />
            <p className="text-xs text-gray-500 mt-1">Found in Ghost Admin → Integrations</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Admin API Key</label>
            <input
              type="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
              placeholder="Your Admin API key"
              value={localConfig.adminKey}
              onChange={e => setLocalConfig({ ...localConfig, adminKey: e.target.value })}
            />
            <p className="text-xs text-gray-500 mt-1">Required for bulk upload (Admin API Key)</p>
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => { onSave(localConfig); onClose(); }}
            className="px-6 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors shadow-lg"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

function App() {
  const [config, setConfig] = useState({
    url: 'http://localhost:2368',
    key: 'e43647ead0c533405cd91290e0',
    adminKey: '6939103ee2b23e00012b58f4:0433ecf12cfd4c11c6e330ebc7eadd862e56cad596387947f7ee39a7cf1b18b7'
  });
  const [posts, setPosts] = useState<GhostPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<LanguageFilter>(LanguageFilter.ALL);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isBulkUploadOpen, setIsBulkUploadOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [expandedQuoteId, setExpandedQuoteId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadPosts = useCallback(async (pageNum: number = 1, append: boolean = false) => {
    if (!hasMore && append) return;

    setLoading(true);
    try {
      const data = await fetchPosts(config.url, config.key, filter, pageNum);
      if (append) {
        setPosts(prev => [...prev, ...data.posts]);
      } else {
        setPosts(data.posts);
      }

      // Check if there are more pages
      setHasMore(data.meta.pagination.next !== null);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [config.url, config.key, filter, hasMore]);

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    loadPosts(1, false);
  }, [config.url, config.key, filter]);

  // Infinite scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (expandedQuoteId) return; // Don't load more when viewing a quote detail

      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;

      // Load more when user is 200px from bottom
      if (scrollTop + clientHeight >= scrollHeight - 200 && !loading && hasMore) {
        const nextPage = page + 1;
        setPage(nextPage);
        loadPosts(nextPage, true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page, loading, hasMore, expandedQuoteId, loadPosts]);

  const handleSearch = () => {
    // Search functionality - can be enhanced with Ghost API search
    console.log('Searching for:', searchQuery);
  };

  const handleQuoteClick = (postId: string) => {
    setExpandedQuoteId(expandedQuoteId === postId ? null : postId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenBulkUpload={() => setIsBulkUploadOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Only show Hero when NOT viewing a quote detail */}
      {!expandedQuoteId && (
        <Hero
          setFilter={setFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={handleSearch}
        />
      )}

      <main className="container mx-auto py-12">
        <div className="flex gap-8">
          {/* Filter Sidebar - Hide when viewing quote detail */}
          {!expandedQuoteId && (
            <FilterSidebar
              isOpen={isFilterOpen}
              onClose={() => setIsFilterOpen(false)}
              selectedLanguages={selectedLanguages}
              setSelectedLanguages={setSelectedLanguages}
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
            />
          )}

          {/* Main Content */}
          <div className="flex-1">
            {/* Hide "All Quotes" header when viewing quote detail */}
            {!expandedQuoteId && (
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-gray-900">
                  {filter === LanguageFilter.ALL ? 'All Quotes' : `${filter} Quotes`}
                </h2>
                <button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-300 rounded-lg font-medium hover:border-red-600 hover:text-red-600 transition-colors"
                >
                  <Filter size={18} />
                  Filters
                </button>
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <div key={n} className="aspect-square bg-gray-200 rounded-lg skeleton" />
                ))}
              </div>
            ) : (
              expandedQuoteId ? (
                <FullPageQuoteView
                  post={posts.find(p => p.id === expandedQuoteId)!}
                  allPosts={posts}
                  onClose={() => setExpandedQuoteId(null)}
                  onQuoteClick={(postId) => setExpandedQuoteId(postId)}
                />
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {posts.length > 0 ? (
                    posts.map(post => (
                      <QuoteCard
                        key={post.id}
                        post={post}
                        onClick={() => handleQuoteClick(post.id)}
                        isExpanded={false}
                      />
                    ))
                  ) : (
                    <div className="col-span-full py-20 text-center">
                      <p className="text-gray-500 text-lg">No quotes found. Try adjusting your filters.</p>
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      </main>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={config}
        onSave={(newConfig) => {
          setConfig(newConfig);
        }}
      />

      <BulkUploadModal
        isOpen={isBulkUploadOpen}
        onClose={() => setIsBulkUploadOpen(false)}
        ghostUrl={config.url}
        adminApiKey={config.adminKey}
        onUploadComplete={() => {
          loadPosts();
        }}
      />

      <footer className="bg-white border-t border-gray-200 py-12 mt-20">
        <div className="container mx-auto text-center">
          <p className="text-gray-500 text-sm mb-4">
            © {new Date().getFullYear()} IndicQuotes. All rights reserved.
          </p>
          <div className="flex justify-center gap-8 text-gray-500 text-sm">
            <a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-red-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-red-600 transition-colors">About Us</a>
            <a href="#" className="hover:text-red-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;