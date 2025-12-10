import React, { useState } from 'react';
import { X, Download, Share2, Heart, Copy, Check } from 'lucide-react';
import { GhostPost } from '../types';

interface QuoteDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    post: GhostPost | null;
}

export const QuoteDetailModal: React.FC<QuoteDetailModalProps> = ({
    isOpen,
    onClose,
    post,
}) => {
    const [isFavorite, setIsFavorite] = useState(false);
    const [linkCopied, setLinkCopied] = useState(false);

    // MUST be called unconditionally - check favorites whenever post changes
    React.useEffect(() => {
        if (!post) return;
        const favorites = JSON.parse(localStorage.getItem('shubhasya_favorites') || '[]');
        setIsFavorite(favorites.includes(post.id));
    }, [post]);

    // Early return AFTER all hooks
    if (!isOpen || !post) return null;

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = post.html;
    const quoteText = tempDiv.textContent || tempDiv.innerText || "";

    const language = post.tags?.find(t =>
        ['Telugu', 'Hindi', 'Tamil', 'English', 'Kannada', 'Malayalam'].includes(t.name)
    )?.name || 'Unknown';

    const category = post.tags?.find(t =>
        !['Telugu', 'Hindi', 'Tamil', 'English', 'Kannada', 'Malayalam'].includes(t.name)
    )?.name || 'Quote';

    // Download functionality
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

    // Share to WhatsApp
    const shareToWhatsApp = () => {
        const text = `${quoteText.substring(0, 100)}... - Shubhasya`;
        const url = `${window.location.origin}/quote/${post.slug}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text + '\n\n' + url)}`, '_blank');
    };

    // Share to Facebook
    const shareToFacebook = () => {
        const url = `${window.location.origin}/quote/${post.slug}`;
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    };

    // Share to Twitter
    const shareToTwitter = () => {
        const text = `${quoteText.substring(0, 200)}... #${language}Quotes #Shubhasya`;
        const url = `${window.location.origin}/quote/${post.slug}`;
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
    };

    // Copy link
    const copyLink = () => {
        const url = `${window.location.origin}/quote/${post.slug}`;
        navigator.clipboard.writeText(url);
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
    };

    // Toggle favorite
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
            <div className="bg-gradient-to-b from-amber-50 to-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-amber-100">
                    <div>
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-700 bg-clip-text text-transparent">
                            Quote Details
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">{language} • {category}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-full"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {/* Image */}
                    <div className="relative mb-6 rounded-xl overflow-hidden shadow-lg">
                        <img
                            src={post.feature_image || `https://picsum.photos/seed/${post.uuid}/1200/800`}
                            alt={post.title}
                            className="w-full h-auto max-h-[500px] object-contain bg-gray-100"
                        />
                    </div>

                    {/* Quote Text */}
                    {quoteText && quoteText.length < 500 && (
                        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 mb-6 border border-amber-100">
                            <p className="text-xl text-gray-800 leading-relaxed text-center italic">
                                "{quoteText}"
                            </p>
                        </div>
                    )}

                    {/* Metadata */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {post.tags?.map(tag => (
                            <span
                                key={tag.id}
                                className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium"
                            >
                                {tag.name}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Actions Footer */}
                <div className="p-6 border-t border-amber-100 bg-white">
                    {/* Primary Actions */}
                    <div className="flex flex-wrap gap-3 mb-4">
                        <button
                            onClick={handleDownload}
                            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 text-white rounded-lg font-semibold hover:from-amber-600 hover:to-yellow-700 transition-all shadow-md hover:shadow-lg"
                        >
                            <Download size={20} />
                            <span>Download</span>
                        </button>
                        <button
                            onClick={toggleFavorite}
                            className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg ${isFavorite
                                ? 'bg-red-500 text-white hover:bg-red-600'
                                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-red-500 hover:text-red-500'
                                }`}
                        >
                            <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
                            <span className="hidden sm:inline">{isFavorite ? 'Saved' : 'Save'}</span>
                        </button>
                    </div>

                    {/* Share Options */}
                    <div className="mb-3">
                        <p className="text-sm font-medium text-gray-600 mb-2">Share via:</p>
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={shareToWhatsApp}
                                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors text-sm"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                </svg>
                                WhatsApp
                            </button>
                            <button
                                onClick={shareToFacebook}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                                Facebook
                            </button>
                            <button
                                onClick={shareToTwitter}
                                className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors text-sm"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                                X
                            </button>
                            <button
                                onClick={copyLink}
                                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm border border-gray-300"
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
