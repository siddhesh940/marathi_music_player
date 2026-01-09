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
];

export const getArtistById = (id: string): Artist | undefined => {
    return artists.find(artist => artist.id === id);
};

export default artists;