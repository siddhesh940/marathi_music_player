// Marathi Music Website - Songs Data

export interface Song {
    id: string;
    title: string;
    artistId: string;
    artistName: string;
    categoryId: string;
    audio: string;
    cover: string | null;
    duration: number;
}

export const songs: Song[] = [
    // Marathi Romantic Songs
    {
        id: 'yad-lagla',
        title: 'Yad Lagla',
        artistId: 'ajay-atul',
        artistName: 'Ajay-Atul',
        categoryId: 'romantic',
        audio: '/songs/romantic/Yad Lagla-320kbps.mp3',
        cover: null,
        duration: 285,
    },
    {
        id: 'sairat-zaala-ji',
        title: 'Sairat Zaala Ji',
        artistId: 'ajay-atul',
        artistName: 'Ajay-Atul',
        categoryId: 'romantic',
        audio: '/songs/romantic/Sairat Zaala Ji-320kbps.mp3',
        cover: null,
        duration: 308,
    },
    {
        id: 'mitwaa',
        title: 'Mitwaa',
        artistId: 'shankar-mahadevan',
        artistName: 'Shankar Mahadevan',
        categoryId: 'romantic',
        audio: '/songs/romantic/Mitwaa-320kbps.mp3',
        cover: null,
        duration: 324,
    },
    {
        id: 'kadhi-tu',
        title: 'Kadhi Tu',
        artistId: 'hrishikesh-ranade',
        artistName: 'Hrishikesh Ranade',
        categoryId: 'romantic',
        audio: '/songs/romantic/Kadhi Tu-320kbps.mp3',
        cover: null,
        duration: 276,
    },
    {
        id: 'mala-ved-laagale',
        title: 'Mala Ved Laagale',
        artistId: 'ajay-atul',
        artistName: 'Ajay-Atul',
        categoryId: 'romantic',
        audio: '/songs/romantic/Mala Ved Laagale Duet Version-128kbps.mp3',
        cover: null,
        duration: 267,
    },
    {
        id: 'aabhas-ha',
        title: 'Aabhas Ha',
        artistId: 'adarsh-shinde',
        artistName: 'Adarsh Shinde',
        categoryId: 'romantic',
        audio: '/songs/romantic/Aabhas-Ha-Marathi.mp3',
        cover: null,
        duration: 280,
    },
    {
        id: 'chaal-turu-turu',
        title: 'Chaal Turu Turu',
        artistId: 'avadhoot-gupte',
        artistName: 'Avadhoot Gupte',
        categoryId: 'romantic',
        audio: '/songs/romantic/Chaal_Turu_Turu.mp3',
        cover: null,
        duration: 245,
    },
    {
        id: 'chandane-shimpit-jashi',
        title: 'Chandane Shimpit Jashi',
        artistId: 'suresh-wadkar',
        artistName: 'Suresh Wadkar',
        categoryId: 'romantic',
        audio: '/songs/romantic/Chandane Shimpit Jashi (PenduJatt.Com.Se).mp3',
        cover: null,
        duration: 290,
    },
    {
        id: 'chimb-bhijalele',
        title: 'Chimb Bhijalele',
        artistId: 'avadhoot-gupte',
        artistName: 'Avadhoot Gupte',
        categoryId: 'romantic',
        audio: '/songs/romantic/Chimb-Bhijalele.mp3',
        cover: null,
        duration: 265,
    },
    {
        id: 'double-seat-kiti-sangaichay',
        title: 'Double Seat - Kiti Sangaichay Mala',
        artistId: 'bela-shende',
        artistName: 'Bela Shende',
        categoryId: 'romantic',
        audio: '/songs/romantic/Double-Seat-Kiti-Sangaichay-Mala.mp3',
        cover: null,
        duration: 275,
    },
    {
        id: 'gulabi-sadi',
        title: 'Gulabi Sadi',
        artistId: 'sanju-rathod',
        artistName: 'Sanju Rathod',
        categoryId: 'romantic',
        audio: '/songs/romantic/Gulabi Sadi-(Mr-Jat.in).mp3',
        cover: null,
        duration: 255,
    },
    {
        id: 'jeev-pisatala',
        title: 'Jeev Pisatala',
        artistId: 'adarsh-shinde',
        artistName: 'Adarsh Shinde',
        categoryId: 'romantic',
        audio: '/songs/romantic/Jeev-Pisatala.mp3',
        cover: null,
        duration: 270,
    },
    {
        id: 'jiv-rangala',
        title: 'Jiv Rangala',
        artistId: 'ajay-atul',
        artistName: 'Ajay-Atul',
        categoryId: 'romantic',
        audio: '/songs/romantic/Jiv-Rangala.mp3',
        cover: null,
        duration: 300,
    },
    {
        id: 'kadhi-tu-2',
        title: 'Kadhi Tu (Version 2)',
        artistId: 'hrishikesh-ranade',
        artistName: 'Hrishikesh Ranade',
        categoryId: 'romantic',
        audio: '/songs/romantic/Kadhi-Tu.mp3',
        cover: null,
        duration: 280,
    },
    {
        id: 'man-udhan-varyache',
        title: 'Man Udhan Varyache',
        artistId: 'ajay-atul',
        artistName: 'Ajay-Atul',
        categoryId: 'romantic',
        audio: '/songs/romantic/Man-Udhan-Varyache.mp3',
        cover: null,
        duration: 295,
    },
    {
        id: 'manachya-dhundit',
        title: 'Manachya Dhundit Lahrit Ye Na',
        artistId: 'jaywant-kulkarni',
        artistName: 'Jaywant Kulkarni',
        categoryId: 'romantic',
        audio: '/songs/romantic/Manachya-dhundit-lahrit-ye-na-with-lyrics-मनाच्या-धुंदीत-लहरीत-ये-ना-Jaywant-Kulkarni.mp3',
        cover: null,
        duration: 310,
    },
    {
        id: 'olya-sanjveli',
        title: 'Olya Sanjveli',
        artistId: 'swapnil-bandodkar',
        artistName: 'Swapnil Bandodkar',
        categoryId: 'romantic',
        audio: '/songs/romantic/Olya-Sanjveli.mp3',
        cover: null,
        duration: 285,
    },
    {
        id: 'rupach-chandana',
        title: 'Rupach Chandana',
        artistId: 'sonal-pawar',
        artistName: 'Sonal Pawar',
        categoryId: 'romantic',
        audio: '/songs/romantic/Rupach-Chandana-रूपाचं-चांदणं-Full-Song-Romantic-Marathi-Song-Sonal-Pawar-Nilesh-Bhagwan.mp3',
        cover: null,
        duration: 275,
    },
    {
        id: 'saaj-hyo-tuza',
        title: 'Saaj Hyo Tuza',
        artistId: 'shankar-mahadevan',
        artistName: 'Shankar Mahadevan',
        categoryId: 'romantic',
        audio: '/songs/romantic/Saaj-Hyo-Tuza.mp3',
        cover: null,
        duration: 290,
    },
    {
        id: 'sukh-kalale',
        title: 'Sukh Kalale',
        artistId: 'bela-shende',
        artistName: 'Bela Shende',
        categoryId: 'romantic',
        audio: '/songs/romantic/Sukh-Kalale.mp3',
        cover: null,
        duration: 260,
    },
    {
        id: 'tula-pahate-re',
        title: 'Tula Pahate Re',
        artistId: 'aarya-ambekar',
        artistName: 'Aarya Ambekar',
        categoryId: 'romantic',
        audio: '/songs/romantic/Tula-Pahate-Re.mp3',
        cover: null,
        duration: 270,
    },
    {
        id: 'tuzyat-jiv-rangala',
        title: 'Tuzyat Jiv Rangala',
        artistId: 'ajay-atul',
        artistName: 'Ajay-Atul',
        categoryId: 'romantic',
        audio: '/songs/romantic/Tuzyat-Jiv-Rangala.mp3',
        cover: null,
        duration: 295,
    },
    {
        id: 'ved-tujha',
        title: 'Ved Tujha',
        artistId: 'ajay-atul',
        artistName: 'Ajay-Atul',
        categoryId: 'romantic',
        audio: '/songs/romantic/Ved Tujha Mp3 Song Download.mp3',
        cover: null,
        duration: 280,
    },
    {
        id: 'aatach-baya-ka-baavarla',
        title: 'Aatach Baya Ka Baavarla',
        artistId: 'ajay-atul',
        artistName: 'Ajay-Atul',
        categoryId: 'romantic',
        audio: '/songs/romantic/VipMarathi.com_-_02_Aatach_Baya_Ka_Baavarla_VipMarathi.Com_(mp3.pm).mp3',
        cover: null,
        duration: 265,
    },
    {
        id: 'ye-go-ye-ye-maina',
        title: 'Ye Go Ye Ye Maina',
        artistId: 'ajay-atul',
        artistName: 'Ajay-Atul',
        categoryId: 'romantic',
        audio: '/songs/romantic/Ye-Go-Ye-Ye-Maina.mp3',
        cover: null,
        duration: 285,
    },
    {
        id: 'saang-na-re',
        title: 'Saang Na Re',
        artistId: 'vaibhav-tatwawadi',
        artistName: 'Vaibhav Tatwawadi',
        categoryId: 'romantic',
        audio: '/songs/romantic/सांग-ना-रे-Saang-Na-Re-Valentines-Day-Special-Mr.-Mrs.-Sadachari-Vaibbhav-Prarthana.mp3',
        cover: null,
        duration: 290,
    },
];

// Helper functions
export const getSongsByCategory = (categoryId: string): Song[] => {
    return songs.filter(song => song.categoryId === categoryId);
};

export const getSongsByArtist = (artistId: string): Song[] => {
    return songs.filter(song => song.artistId === artistId);
};

export const searchSongs = (query: string): Song[] => {
    const lowerQuery = query.toLowerCase().trim();
    if (!lowerQuery) return [];
    
    return songs.filter(
        song =>
            song.title.toLowerCase().includes(lowerQuery) ||
            song.artistName.toLowerCase().includes(lowerQuery)
    );
};

export const getUniqueArtistsFromSongs = (songs: Song[]): { id: string; name: string }[] => {
    const artistMap = new Map<string, string>();
    songs.forEach(song => {
        if (!artistMap.has(song.artistId)) {
            artistMap.set(song.artistId, song.artistName);
        }
    });
    return Array.from(artistMap.entries()).map(([id, name]) => ({ id, name }));
};

export default songs;