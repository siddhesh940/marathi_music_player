import { Play } from 'lucide-react';
import { Link } from 'react-router';
import { useAudio } from '../context/audio-provider';
import { artists } from '../data/artists';
import { categories } from '../data/categories';
import { songs } from '../data/songs';

const Home = () => {
    const { playSong, setQueue } = useAudio();
    const recentSongs = songs.slice(0, 6);
    const featuredCategories = categories.slice(0, 6);

    return (
        <div className="p-6 space-y-10">
            {/* Welcome Section */}
            <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Marathi Music</span>
                </h1>
                <p className="text-zinc-400">Discover the best of Marathi music</p>
            </div>

            {/* Top Marathi Artists */}
            <section>
                <h2 className="text-xl font-semibold text-white mb-4">Top Marathi Artists</h2>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                    {artists.map((artist) => (
                        <Link
                            key={artist.id}
                            to={`/artist/${artist.id}`}
                            className="flex flex-col items-center gap-3 p-3 rounded-xl hover:bg-zinc-800/50 transition-all group"
                        >
                            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-2 border-zinc-700 group-hover:border-purple-500 flex items-center justify-center text-2xl text-white font-bold shadow-lg overflow-hidden transition-all">
                                {artist.image ? (
                                    <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                                ) : (
                                    artist.name.charAt(0)
                                )}
                            </div>
                            <span className="text-white text-sm font-medium text-center truncate w-full group-hover:text-purple-300 transition-colors">
                                {artist.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Categories */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-white">Browse Categories</h2>
                    <Link to="/categories" className="text-purple-400 hover:text-purple-300 text-sm font-medium">
                        See all
                    </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                    {featuredCategories.map((category) => (
                        <Link
                            key={category.id}
                            to={`/category/${category.id}`}
                            className="group relative overflow-hidden rounded-xl aspect-square bg-gradient-to-br from-zinc-800 to-zinc-900 hover:from-purple-900/30 hover:to-zinc-900 transition-all duration-300"
                        >
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                                <span className="text-4xl mb-2">{category.icon}</span>
                                <span className="text-white font-medium text-sm group-hover:text-purple-300 transition-colors">
                                    {category.name}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Recently Added */}
            <section>
                <h2 className="text-xl font-semibold text-white mb-4">Recently Added</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                    {recentSongs.map((song) => (
                        <div
                            key={song.id}
                            onClick={() => {
                                setQueue(songs);
                                playSong(song);
                            }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-square rounded-lg overflow-hidden bg-zinc-800 mb-3">
                                {song.cover ? (
                                    <img src={song.cover} alt={song.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/50 to-zinc-900">
                                        <span className="text-4xl">🎵</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center">
                                        <Play className="w-5 h-5 text-white fill-current ml-1" />
                                    </div>
                                </div>
                            </div>
                            <p className="text-white font-medium text-sm truncate group-hover:text-purple-300 transition-colors">
                                {song.title}
                            </p>
                            <p className="text-zinc-500 text-sm truncate">{song.artistName}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;