import React, { useState, useEffect } from 'react';
import { X, Download, Heart, Copy, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { GhostPost } from '../types';

interface FullPageQuoteViewProps {
    post: GhostPost;
    allPosts: GhostPost[];
    onClose: () => void;
    onQuoteClick: (postId: string) => void;
}

export const FullPageQuoteView: React.FC<FullPageQuoteViewProps> = ({
    post,
    allPosts,
    onClose,
    onQuoteClick
}) => {
    const [isFavorite, setIsFavorite] = useState(false);
    const [linkCopied, setLinkCopied] = useState(false);

    useEffect(() => {
        const favorites = JSON.parse(localStorage.getItem('shubhasya_favorites') || '[]');
        setIsFavorite(favorites.includes(post.id));
        // Scroll to top when quote opens
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [post.id]);

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = post.html;
    const quoteText = tempDiv.textContent || tempDiv.innerText || "";

    const language = post.tags?.find(t =>
        ['Telugu', 'Hindi', 'Tamil', 'English', 'Kannada', 'Malayalam'].includes(t.name)
    )?.name || 'Unknown';

    const category = post.tags?.find(t =>
        !['Telugu', 'Hindi', 'Tamil', 'English', 'Kannada', 'Malayalam'].includes(t.name)
    )?.name || 'Quote';

    // Get related quotes (same language or category)
    const relatedQuotes = allPosts
        .filter(p => p.id !== post.id && (
            p.tags?.some(t => t.name === language) ||
            p.tags?.some(t => t.name === category)
        ))
        .slice(0, 12);

    const handleDownload = async () => {
        try {
            const response = await fetch(post.feature_image || '');
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `shubhasya-${language.toLowerCase()}-${post.slug}.jpg`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed:', error);
        }
    };

    const shareToWhatsApp = () => {
        const text = `${quoteText.substring(0, 100)}... - Shubhasya`;
        const url = `${window.location.origin}/quote/${post.slug}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text + '\n\n' + url)}`, '_blank');
    };

    const shareToFacebook = () => {
        const url = `${window.location.origin}/quote/${post.slug}`;
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    };

    const shareToTwitter = () => {
        const text = `${quoteText.substring(0, 200)}... #${language}Quotes #Shubhasya`;
        const url = `${window.location.origin}/quote/${post.slug}`;
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
    };

    const copyLink = () => {
        const url = `${window.location.origin}/quote/${post.slug}`;
        navigator.clipboard.writeText(url);
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
    };

    const toggleFavorite = () => {
        const favorites = JSON.parse(localStorage.getItem('shubhasya_favorites') || '[]');
        if (favorites.includes(post.id)) {
            localStorage.setItem('shubhasya_favorites',
                JSON.stringify(favorites.filter((id: string) => id !== post.id))
            );
            setIsFavorite(false);
        } else {
            localStorage.setItem('shubhasya_favorites',
                JSON.stringify([...favorites, post.id])
            );
            setIsFavorite(true);
        }
    };

    return (
        <div className="col-span-full bg-white min-h-screen">
            {/* Close Button - Fixed */}
            <button
                onClick={onClose}
                className="fixed top-24 right-8 z-50 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all group border border-gray-200"
            >
                <X className="w-6 h-6 text-gray-600 group-hover:text-amber-700 transition-colors" />
            </button>

            {/* Compact Actions Bar - Centered below image */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Main Image - Center Stage */}
                <div className="flex justify-center mb-6">
                    <img
                        src={post.feature_image || `https://picsum.photos/seed/${post.uuid}/1200/800`}
                        alt={post.title}
                        className="max-w-full max-h-[600px] w-auto h-auto object-contain rounded-lg shadow-xl"
                    />
                </div>

                {/* Compact Action Buttons - Below Image */}
                <div className="flex items-center justify-center gap-3 mb-4">
                    {/* Tags */}
                    <div className="flex gap-2">
                        {post.tags?.slice(0, 2).map(tag => (
                            <span
                                key={tag.id}
                                className="px-2 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium"
                            >
                                {tag.name}
                            </span>
                        ))}
                    </div>

                    <span className="text-gray-300">|</span>

                    {/* Download */}
                    <button
                        onClick={handleDownload}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 text-white rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors"
                        title="Download Quote"
                    >
                        <Download size={16} />
                        <span>Download</span>
                    </button>

                    {/* Favorite */}
                    <button
                        onClick={toggleFavorite}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${isFavorite
                            ? 'bg-red-500 text-white hover:bg-red-600'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        title={isFavorite ? 'Saved' : 'Save to Favorites'}
                    >
                        <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
                    </button>

                    <span className="text-gray-300">|</span>

                    {/* Share Buttons - Compact */}
                    <button
                        onClick={shareToWhatsApp}
                        className="p-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                        title="Share on WhatsApp"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                        </svg>
                    </button>

                    <button
                        onClick={shareToFacebook}
                        className="p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        title="Share on Facebook"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                    </button>

                    <button
                        onClick={shareToTwitter}
                        className="p-1.5 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                        title="Share on X"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                    </button>

                    <button
                        onClick={copyLink}
                        className="p-1.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors border border-gray-300"
                        title="Copy Link"
                    >
                        {linkCopied ? (
                            <Check size={16} className="text-green-600" />
                        ) : (
                            <Copy size={16} />
                        )}
                    </button>
                </div>

                {/* Quote Text - If available */}
                {quoteText && quoteText.length < 300 && (
                    <div className="max-w-3xl mx-auto text-center mb-8">
                        <p className="text-lg text-gray-700 italic">
                            "{quoteText}"
                        </p>
                    </div>
                )}
            </div>

            {/* Related Quotes Section - Grid Layout */}
            {relatedQuotes.length > 0 && (
                <div className="bg-gray-50 py-12 px-4 border-t border-gray-200">
                    <div className="max-w-7xl mx-auto">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">
                            Related Quotes
                        </h2>

                        {/* Grid Layout - 3-4 rows, expandable */}
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                            {relatedQuotes.map(relatedPost => (
                                <div
                                    key={relatedPost.id}
                                    onClick={() => onQuoteClick(relatedPost.id)}
                                    className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group"
                                >
                                    <div className="relative aspect-square overflow-hidden bg-gray-100">
                                        <img
                                            src={relatedPost.feature_image || `https://picsum.photos/seed/${relatedPost.uuid}/400/400`}
                                            alt={relatedPost.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <div className="p-2">
                                        <div className="flex gap-1 flex-wrap">
                                            {relatedPost.tags?.slice(0, 2).map(tag => (
                                                <span
                                                    key={tag.id}
                                                    className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full text-xs font-medium"
                                                >
                                                    {tag.name}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Load More - For future infinite scroll */}
                        {relatedQuotes.length >= 12 && (
                            <div className="text-center mt-8">
                                <button className="px-6 py-3 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 transition-colors">
                                    Load More Quotes
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
