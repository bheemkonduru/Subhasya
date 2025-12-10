// Ghost Admin API Service for bulk uploading quote images

export interface UploadProgress {
    filename: string;
    status: 'pending' | 'uploading' | 'success' | 'error';
    progress: number;
    error?: string;
}

export interface BulkUploadOptions {
    language: string;
    category: string;
    onProgress?: (progress: UploadProgress[]) => void;
}

/**
 * Generate JWT token for Ghost Admin API
 */
async function generateAdminToken(apiKey: string): Promise<string> {
    // Split the key into ID and SECRET
    const [id, secret] = apiKey.split(':');

    // Create the token (header + payload)
    const header = { alg: 'HS256', typ: 'JWT', kid: id };
    const payload = {
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 5 * 60, // 5 minutes
        aud: '/admin/'
    };

    // Simple JWT encoding (for browser compatibility)
    const base64UrlEncode = (obj: any) => {
        return btoa(JSON.stringify(obj))
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=/g, '');
    };

    const headerEncoded = base64UrlEncode(header);
    const payloadEncoded = base64UrlEncode(payload);
    const unsignedToken = `${headerEncoded}.${payloadEncoded}`;

    // Create HMAC signature using Web Crypto API
    const encoder = new TextEncoder();

    // Convert hex secret to bytes
    const secretBytes = new Uint8Array(secret.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16)));
    const messageData = encoder.encode(unsignedToken);

    const key = await crypto.subtle.importKey(
        'raw',
        secretBytes,
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );

    const signature = await crypto.subtle.sign('HMAC', key, messageData);
    const signatureArray = Array.from(new Uint8Array(signature));
    const signatureBase64 = btoa(String.fromCharCode(...signatureArray))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '');

    return `${unsignedToken}.${signatureBase64}`;
}

/**
 * Upload a single image to Ghost and create a post
 */
export async function uploadQuoteImage(
    file: File,
    options: BulkUploadOptions,
    ghostUrl: string,
    adminApiKey: string
): Promise<{ success: boolean; error?: string }> {
    try {
        // Generate JWT token
        const token = await generateAdminToken(adminApiKey);

        // Step 1: Upload image to Ghost
        const formData = new FormData();
        formData.append('file', file);

        const uploadResponse = await fetch(`${ghostUrl}/ghost/api/admin/images/upload/`, {
            method: 'POST',
            headers: {
                'Authorization': `Ghost ${token}`,
            },
            body: formData,
        });

        if (!uploadResponse.ok) {
            const errorText = await uploadResponse.text();
            throw new Error(`Image upload failed: ${uploadResponse.statusText} - ${errorText}`);
        }

        const uploadData = await uploadResponse.json();
        const imageUrl = uploadData.images[0].url;

        // Step 2: Create a post with the uploaded image
        const postData = {
            posts: [{
                title: file.name.replace(/\.(jpg|jpeg|png|gif|webp)$/i, ''),
                status: 'published',
                feature_image: imageUrl,
                html: `<img src="${imageUrl}" alt="${file.name}" />`,
                tags: [
                    { name: options.language },
                    { name: options.category }
                ],
                published_at: new Date().toISOString(),
            }]
        };

        const postResponse = await fetch(`${ghostUrl}/ghost/api/admin/posts/`, {
            method: 'POST',
            headers: {
                'Authorization': `Ghost ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData),
        });

        if (!postResponse.ok) {
            const errorText = await postResponse.text();
            throw new Error(`Post creation failed: ${postResponse.statusText} - ${errorText}`);
        }

        return { success: true };
    } catch (error) {
        console.error('Upload error:', error);
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}

/**
 * Bulk upload multiple quote images
 */
export async function bulkUploadQuotes(
    files: File[],
    options: BulkUploadOptions,
    ghostUrl: string,
    adminApiKey: string
): Promise<{ total: number; successful: number; failed: number }> {
    const progressMap: Map<string, UploadProgress> = new Map();

    // Initialize progress
    files.forEach(file => {
        progressMap.set(file.name, {
            filename: file.name,
            status: 'pending',
            progress: 0,
        });
    });

    const updateProgress = () => {
        if (options.onProgress) {
            options.onProgress(Array.from(progressMap.values()));
        }
    };

    let successful = 0;
    let failed = 0;

    // Upload files sequentially to avoid overwhelming the server
    for (const file of files) {
        const progress = progressMap.get(file.name)!;
        progress.status = 'uploading';
        progress.progress = 50;
        updateProgress();

        const result = await uploadQuoteImage(file, options, ghostUrl, adminApiKey);

        if (result.success) {
            progress.status = 'success';
            progress.progress = 100;
            successful++;
        } else {
            progress.status = 'error';
            progress.error = result.error;
            failed++;
        }
        updateProgress();
    }

    return { total: files.length, successful, failed };
}
