// Marathi Music Website - Artists Data

export interface Artist {
    id: string;
    name: string;
    image: string | null;
}

export const artists: Artist[] = [
    {
        id: 'ajay-atul',
        name: 'Ajay-Atul',
        image: null,
    },
    {
        id: 'shankar-mahadevan',
        name: 'Shankar Mahadevan',
        image: null,
    },
    {
        id: 'avadhoot-gupte',
        name: 'Avadhoot Gupte',
        image: null,
    },
    {
        id: 'hrishikesh-ranade',
        name: 'Hrishikesh Ranade',
        image: null,
    },
    {
        id: 'lata-mangeshkar',
        name: 'Lata Mangeshkar',
        image: null,
    },
    {
        id: 'asha-bhosle',
        name: 'Asha Bhosle',
        image: null,
    },
    {
        id: 'suresh-wadkar',
        name: 'Suresh Wadkar',
        image: null,
    },
    {
        id: 'adarsh-shinde',
        name: 'Adarsh Shinde',
        image: null,
    },
    {
        id: 'bela-shende',
        name: 'Bela Shende',
        image: null,
    },
    {
        id: 'sanju-rathod',
        name: 'Sanju Rathod',
        image: null,
    },
    {
        id: 'jaywant-kulkarni',
        name: 'Jaywant Kulkarni',
        image: null,
    },
    {
        id: 'swapnil-bandodkar',
        name: 'Swapnil Bandodkar',
        image: null,
    },
    {
        id: 'sonal-pawar',
        name: 'Sonal Pawar',
        image: null,
    },
    {
        id: 'aarya-ambekar',
        name: 'Aarya Ambekar',
        image: null,
    },
    {
        id: 'vaibhav-tatwawadi',
        name: 'Vaibhav Tatwawadi',
        image: null,
    },
    {
        id: 'dj-kiran-ng',
        name: 'DJ Kiran NG',
        image: null,
    },
    {
        id: 'traditional',
        name: 'Traditional',
        image: null,
    },
    {
        id: 'amitraj',
        name: 'Amitraj',
        image: null,
    },
    {
        id: 'dj-shubham-k',
        name: 'DJ Shubham K',
        image: null,
    },
    {
        id: 'mr-jat',
        name: 'Mr Jat',
        image: null,
    },
    {
        id: 'chinmay-mandlekar',
        name: 'Chinmay Mandlekar',
        image: null,
    },
    {
        id: 'dj-piyush-kolhapur',
        name: 'DJ Piyush Kolhapur',
        image: null,
    },
    {
        id: 'mahesh-manjrekar',
        name: 'Mahesh Manjrekar',
        image: null,
    },
    {
        id: 'shreyas-talpade',
        name: 'Shreyas Talpade',
        image: null,
    },
    {
        id: 'aagri-koli-artist',
        name: 'Aagri Koli Artist',
        image: null,
    },
    {
        id: 'kids-artist',
        name: 'Kids Artist',
        image: null,
    },
    {
        id: 'rock-marathi-artist',
        name: 'Rock Marathi Artist',
        image: null,
    },
];

export const getArtistById = (id: string): Artist | undefined => {
    return artists.find(artist => artist.id === id);
};

export default artists;
