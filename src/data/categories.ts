// Marathi Music Website - Categories Data

export interface Category {
    id: string;
    name: string;
    description: string;
    icon: string;
    image: string | null;
}

export const categories: Category[] = [
    {
        id: 'romantic',
        name: 'Marathi Romantic Songs',
        description: 'Beautiful love songs in Marathi',
        icon: '💕',
        image: null,
    },
    {
        id: 'aagri-koli',
        name: 'Aagri – Koli Songs',
        description: 'Traditional Aagri and Koli folk music',
        icon: '🚣',
        image: null,
    },
    {
        id: 'prabhat-geete',
        name: 'Prabhat Geete (Morning Bhajans)',
        description: 'Devotional morning songs',
        icon: '🌅',
        image: null,
    },
    {
        id: 'shivaji-maharaj',
        name: 'Chhatrapati Shivaji Maharaj Songs',
        description: 'Songs honoring Chhatrapati Shivaji Maharaj',
        icon: '⚔️',
        image: null,
    },
    {
        id: 'lavani',
        name: 'Sanvarachi / Lavani Songs',
        description: 'Traditional Lavani dance music',
        icon: '💃',
        image: null,
    },
    {
        id: 'ganpati',
        name: 'Ganpati Bappa Songs',
        description: 'Devotional songs for Lord Ganesha',
        icon: '🙏',
        image: null,
    },
    {
        id: 'ekvira-aai',
        name: 'Ekvira Aai Songs',
        description: 'Devotional songs for Ekvira Aai',
        icon: '🔱',
        image: null,
    },
    {
        id: 'vitthal-abhang',
        name: 'Vitthal – Pandharpur Abhang',
        description: 'Traditional Abhang devotional songs',
        icon: '🙏',
        image: null,
    },
    {
        id: 'marathi-rap',
        name: 'Marathi Rap / Hip-Hop',
        description: 'Modern Marathi rap and hip-hop',
        icon: '🎤',
        image: null,
    },
    {
        id: 'movie-hits',
        name: 'Marathi Movie Hits',
        description: 'Popular songs from Marathi films',
        icon: '🎬',
        image: null,
    },
    {
        id: 'bhavgeet',
        name: 'Classical Marathi Bhavgeet',
        description: 'Classical Marathi poetry songs',
        icon: '🎶',
        image: null,
    },
    {
        id: 'tamasha-lokgeet',
        name: 'Tamasha / Lokgeet',
        description: 'Traditional folk theatre music',
        icon: '🎭',
        image: null,
    },
    {
        id: 'festival-special',
        name: 'Festival Special',
        description: 'Gudi Padwa, Diwali and festival songs',
        icon: '🎉',
        image: null,
    },
    {
        id: 'balgeet',
        name: 'Balgeet (Kids Marathi Songs)',
        description: 'Fun songs for children in Marathi',
        icon: '👶',
        image: null,
    },
];

export const getCategoryById = (id: string): Category | undefined => {
    return categories.find(cat => cat.id === id);
};

export default categories;