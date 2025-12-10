import React, { useState } from 'react';
import { X, Download, Share2, Heart, Copy, Check, ChevronDown } from 'lucide-react';
import { GhostPost } from '../types';

interface ExpandedQuoteViewProps {
    post: GhostPost;
    onClose: () => void;
}

export const ExpandedQuoteView: React.FC<ExpandedQuoteViewProps> = ({ post, onClose }) => {
    const [isFavorite, setIsFavorite] = useState(false);
    const [linkCopied, setLinkCopied] = useState(false);

    React.useEffect(() => {
        const favorites = JSON.parse(localStorage.getItem('shubhasya_favorites') || '[]');
        setIsFavorite(favorites.includes(post.id));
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
        <div className="col-span-full bg-gradient-to-br from-amber-50 via-white to-cream-50 rounded-2xl shadow-2xl overflow-hidden animate-expandIn border border-amber-100">
            {/* Close Button */}
            <div className="flex justify-end p-4">
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-amber-100 rounded-full transition-colors group"
                >
                    <ChevronDown className="w-6 h-6 text-gray-600 group-hover:text-amber-700 transition-colors" />
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8 p-8 pt-0">
                {/* Left: Image */}
                <div className="relative">
                    <div className="sticky top-24">
                        <div className="relative rounded-xl overflow-hidden shadow-xl">
                            <img
                                src={post.feature_image || `https://picsum.photos/seed/${post.uuid}/1200/800`}
                                alt={post.title}
                                className="w-full h-auto object-cover"
                            />
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mt-4">
                            {post.tags?.map(tag => (
                                <span
                                    key={tag.id}
                                    className="px-3 py-1.5 bg-amber-100 text-amber-800 rounded-full text-sm font-medium"
                                >
                                    {tag.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right: Actions & Info */}
                <div className="flex flex-col">
                    {/* Header */}
                    <div className="mb-6">
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-yellow-700 bg-clip-text text-transparent mb-2">
                            {language} Quote
                        </h2>
                        <p className="text-gray-600">{category}</p>
                    </div>

                    {/* Quote Text */}
                    {quoteText && quoteText.length < 500 && (
                        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 mb-6 border border-amber-100">
                            <p className="text-lg text-gray-800 leading-relaxed italic">
                                "{quoteText}"
                            </p>
                        </div>
                    )}

                    {/* Primary Actions */}
                    <div className="space-y-3 mb-6">
                        <button
                            onClick={handleDownload}
                            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-amber-500 to-yellow-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-yellow-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                        >
                            <Download size={22} />
                            <span>Download Quote</span>
                        </button>

                        <button
                            onClick={toggleFavorite}
                            className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg transform hover:scale-[1.02] ${isFavorite
                                    ? 'bg-red-500 text-white hover:bg-red-600'
                                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-red-500 hover:text-red-500'
                                }`}
                        >
                            <Heart size={22} fill={isFavorite ? 'currentColor' : 'none'} />
                            <span>{isFavorite ? 'Saved to Favorites' : 'Save to Favorites'}</span>
                        </button>
                    </div>

                    {/* Share Section */}
                    <div className="border-t border-amber-100 pt-6">
                        <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">Share This Quote</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={shareToWhatsApp}
                                className="flex items-center justify-center gap-2 px-4 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-all shadow-md hover:shadow-lg"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                </svg>
                                WhatsApp
                            </button>

                            <button
                                onClick={shareToFacebook}
                                className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                                Facebook
                            </button>

                            <button
                                onClick={shareToTwitter}
                                className="flex items-center justify-center gap-2 px-4 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-all shadow-md hover:shadow-lg"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                                X
                            </button>

                            <button
                                onClick={copyLink}
                                className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-all border border-gray-300"
                            >
                                {linkCopied ? (
                                    <>
                                        <Check size={18} className="text-green-600" />
                                        Copied!
                                    </>
                                ) : (
                                    <>
                                        <Copy size={18} />
                                        Copy Link
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
