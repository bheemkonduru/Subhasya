import { GhostPost, GhostResponse, LanguageFilter } from '../types';

const MOCK_DELAY = 800;

// Mock Data to simulate a rich Ghost CMS content specifically for quotes
const MOCK_POSTS: GhostPost[] = [
  {
    id: '1',
    uuid: 'uuid-1',
    title: 'Success is not final',
    slug: 'success-quote-telugu',
    html: '<p>విజయం అంతిమం కాదు, ఓటమి ఫేటల్ కాదు. కొనసాగించాలనే ధైర్యమే ముఖ్యం.</p>',
    feature_image: 'https://picsum.photos/seed/quote1/800/1000',
    excerpt: 'Winston Churchill quote in Telugu.',
    tags: [{ id: 't1', name: 'Motivation', slug: 'motivation' }, { id: 'l1', name: 'Telugu', slug: 'telugu' }],
    authors: [{ id: 'a1', name: 'Admin', slug: 'admin', profile_image: 'https://picsum.photos/50/50' }],
    created_at: new Date().toISOString(),
    published_at: new Date().toISOString(),
  },
  {
    id: '2',
    uuid: 'uuid-2',
    title: 'Life is beautiful',
    slug: 'life-hindi',
    html: '<p>ज़िंदगी एक सफर है सुहाना, यहां कल क्या हो किसने जाना।</p>',
    feature_image: 'https://picsum.photos/seed/quote2/800/600',
    excerpt: 'Classic Hindi song lyrics about life.',
    tags: [{ id: 't2', name: 'Life', slug: 'life' }, { id: 'l2', name: 'Hindi', slug: 'hindi' }],
    authors: [{ id: 'a1', name: 'Admin', slug: 'admin' }],
    created_at: new Date().toISOString(),
    published_at: new Date().toISOString(),
  },
  {
    id: '3',
    uuid: 'uuid-3',
    title: 'Dream Big',
    slug: 'dream-big-tamil',
    html: '<p>பெரிய கனவு காணுங்கள், கடினமாக உழையுங்கள்.</p>',
    feature_image: 'https://picsum.photos/seed/quote3/800/800',
    excerpt: 'Dream big and work hard.',
    tags: [{ id: 't1', name: 'Motivation', slug: 'motivation' }, { id: 'l3', name: 'Tamil', slug: 'tamil' }],
    authors: [{ id: 'a1', name: 'Admin', slug: 'admin' }],
    created_at: new Date().toISOString(),
    published_at: new Date().toISOString(),
  },
  {
    id: '4',
    uuid: 'uuid-4',
    title: 'Nature Peace',
    slug: 'nature-telugu',
    html: '<p>ప్రకృతిలో గడిపే ప్రతి క్షణం ఒక వరం.</p>',
    feature_image: 'https://picsum.photos/seed/quote4/800/1200',
    excerpt: 'Nature peace quote.',
    tags: [{ id: 't3', name: 'Nature', slug: 'nature' }, { id: 'l1', name: 'Telugu', slug: 'telugu' }],
    authors: [{ id: 'a1', name: 'Admin', slug: 'admin' }],
    created_at: new Date().toISOString(),
    published_at: new Date().toISOString(),
  },
  {
    id: '5',
    uuid: 'uuid-5',
    title: 'Love is all',
    slug: 'love-english',
    html: '<p>Love is not about possession, it is about appreciation.</p>',
    feature_image: 'https://picsum.photos/seed/quote5/800/1000',
    excerpt: 'Osho quote on love.',
    tags: [{ id: 't4', name: 'Love', slug: 'love' }, { id: 'l4', name: 'English', slug: 'english' }],
    authors: [{ id: 'a1', name: 'Admin', slug: 'admin' }],
    created_at: new Date().toISOString(),
    published_at: new Date().toISOString(),
  },
  {
    id: '6',
    uuid: 'uuid-6',
    title: 'Do not give up',
    slug: 'dont-give-up-hindi',
    html: '<p>कोशिश करने वालों की कभी हार नहीं होती।</p>',
    feature_image: 'https://picsum.photos/seed/quote6/800/800',
    excerpt: 'Harivansh Rai Bachchan.',
    tags: [{ id: 't1', name: 'Motivation', slug: 'motivation' }, { id: 'l2', name: 'Hindi', slug: 'hindi' }],
    authors: [{ id: 'a1', name: 'Admin', slug: 'admin' }],
    created_at: new Date().toISOString(),
    published_at: new Date().toISOString(),
  },
];

export const fetchPosts = async (
  url: string,
  key: string,
  filter: LanguageFilter,
  page: number = 1
): Promise<GhostResponse> => {
  // If no URL/Key provided, return Mock Data
  if (!url || !key) {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = MOCK_POSTS;
        if (filter !== LanguageFilter.ALL) {
          filtered = MOCK_POSTS.filter(post =>
            post.tags?.some(tag => tag.name.toLowerCase() === filter.toLowerCase())
          );
        }
        resolve({
          posts: filtered,
          meta: {
            pagination: {
              page: 1,
              limit: 15,
              pages: 1,
              total: filtered.length,
              next: null,
              prev: null
            }
          }
        });
      }, MOCK_DELAY);
    });
  }

  // Real Ghost API Call
  try {
    // Construct filter string for Ghost API
    let filterString = '';
    if (filter !== LanguageFilter.ALL) {
      filterString = `&filter=tag:${filter.toLowerCase()}`;
    }

    const apiEndpoint = `${url}/ghost/api/content/posts/?key=${key}&include=tags,authors&limit=all&page=${page}${filterString}`;

    const response = await fetch(apiEndpoint);
    if (!response.ok) {
      throw new Error(`Ghost API Error: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch from Ghost:", error);
    throw error;
  }
};
