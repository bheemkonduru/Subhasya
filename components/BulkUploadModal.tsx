import React, { useState, useCallback } from 'react';
import { Upload, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { bulkUploadQuotes, UploadProgress } from '../services/bulkUploadService';

interface BulkUploadModalProps {
    isOpen: boolean;
    onClose: () => void;
    ghostUrl: string;
    adminApiKey: string;
    onUploadComplete: () => void;
}

export const BulkUploadModal: React.FC<BulkUploadModalProps> = ({
    isOpen,
    onClose,
    ghostUrl,
    adminApiKey,
    onUploadComplete,
}) => {
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [language, setLanguage] = useState('Telugu');
    const [category, setCategory] = useState('Motivation');
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
    const [uploadComplete, setUploadComplete] = useState(false);

    const languages = ['Telugu', 'Hindi', 'Tamil', 'English', 'Kannada', 'Malayalam'];
    const categories = ['Motivation', 'Life', 'Love', 'Nature', 'Success', 'Wisdom', 'Peace'];

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        const files = Array.from(e.dataTransfer.files).filter((file: File) =>
            file.type.startsWith('image/')
        );
        setSelectedFiles(prev => [...prev, ...files]);
    }, []);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setSelectedFiles(prev => [...prev, ...files]);
        }
    };

    const removeFile = (index: number) => {
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleUpload = async () => {
        if (selectedFiles.length === 0) return;

        setIsUploading(true);
        setUploadComplete(false);

        const result = await bulkUploadQuotes(
            selectedFiles,
            {
                language,
                category,
                onProgress: setUploadProgress,
            },
            ghostUrl,
            adminApiKey
        );

        setIsUploading(false);
        setUploadComplete(true);

        // Auto-close after 2 seconds if all successful
        if (result.failed === 0) {
            setTimeout(() => {
                onUploadComplete();
                handleClose();
            }, 2000);
        }
    };

    const handleClose = () => {
        setSelectedFiles([]);
        setUploadProgress([]);
        setUploadComplete(false);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Bulk Upload Quotes</h2>
                        <p className="text-sm text-gray-500 mt-1">Upload multiple quote images at once</p>
                    </div>
                    <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {!isUploading && !uploadComplete && (
                        <>
                            {/* Language & Category Selection */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                                    <select
                                        value={language}
                                        onChange={(e) => setLanguage(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                                    >
                                        {languages.map(lang => (
                                            <option key={lang} value={lang}>{lang}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Drop Zone */}
                            <div
                                onDrop={handleDrop}
                                onDragOver={(e) => e.preventDefault()}
                                className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-red-500 transition-colors cursor-pointer bg-gray-50"
                            >
                                <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                                <p className="text-lg font-medium text-gray-700 mb-2">
                                    Drag & drop quote images here
                                </p>
                                <p className="text-sm text-gray-500 mb-4">or</p>
                                <label className="inline-block px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors cursor-pointer">
                                    Browse Files
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        onChange={handleFileSelect}
                                        className="hidden"
                                    />
                                </label>
                            </div>

                            {/* Selected Files */}
                            {selectedFiles.length > 0 && (
                                <div className="mt-6">
                                    <h3 className="font-semibold text-gray-900 mb-3">
                                        Selected Images ({selectedFiles.length})
                                    </h3>
                                    <div className="grid grid-cols-4 gap-4 max-h-64 overflow-y-auto">
                                        {selectedFiles.map((file, index) => (
                                            <div key={index} className="relative group">
                                                <img
                                                    src={URL.createObjectURL(file)}
                                                    alt={file.name}
                                                    className="w-full aspect-square object-cover rounded-lg"
                                                />
                                                <button
                                                    onClick={() => removeFile(index)}
                                                    className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <X size={16} />
                                                </button>
                                                <p className="text-xs text-gray-600 mt-1 truncate">{file.name}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    {/* Upload Progress */}
                    {isUploading && (
                        <div className="space-y-3">
                            <h3 className="font-semibold text-gray-900 mb-4">Uploading...</h3>
                            {uploadProgress.map((progress, index) => (
                                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                    {progress.status === 'uploading' && (
                                        <Loader2 className="animate-spin text-blue-600" size={20} />
                                    )}
                                    {progress.status === 'success' && (
                                        <CheckCircle className="text-green-600" size={20} />
                                    )}
                                    {progress.status === 'error' && (
                                        <AlertCircle className="text-red-600" size={20} />
                                    )}
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-900">{progress.filename}</p>
                                        {progress.error && (
                                            <p className="text-xs text-red-600">{progress.error}</p>
                                        )}
                                    </div>
                                    <span className="text-sm text-gray-500">{progress.progress}%</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Upload Complete */}
                    {uploadComplete && (
                        <div className="text-center py-12">
                            <CheckCircle className="mx-auto h-16 w-16 text-green-600 mb-4" />
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Upload Complete!</h3>
                            <p className="text-gray-600">
                                Successfully uploaded {uploadProgress.filter(p => p.status === 'success').length} quotes
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                {!isUploading && !uploadComplete && (
                    <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
                        <button
                            onClick={handleClose}
                            className="px-6 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleUpload}
                            disabled={selectedFiles.length === 0}
                            className="px-6 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Upload {selectedFiles.length} {selectedFiles.length === 1 ? 'Quote' : 'Quotes'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
