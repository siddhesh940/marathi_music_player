import { ArrowLeft, Play } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { useAudio } from '../context/audio-provider';
import { getArtistById } from '../data/artists';
import { getCategoryById } from '../data/categories';
import { getSongsByCategory, getUniqueArtistsFromSongs } from '../data/songs';

export default function CategoryDetails() {
    const { id } = useParams<{ id: string }>();
    const { playSong, setQueue } = useAudio();
    
    const category = id ? getCategoryById(id) : null;
    const songs = id ? getSongsByCategory(id) : [];
    const artistIds = getUniqueArtistsFromSongs(songs);
    const artists = artistIds.map(artist => getArtistById(artist.id)).filter(Boolean);

    if (!category) {
        return (
            <div className="p-6 text-center">
                <p className="text-zinc-400">Category not found</p>
                <Link to="/categories" className="text-purple-400 hover:underline mt-4 inline-block">
                    Back to Categories
                </Link>
            </div>
        );
    }

    const handlePlayAll = () => {
        if (songs.length > 0) {
            setQueue(songs);
            playSong(songs[0]);
        }
    };

    const formatDuration = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <Link 
                    to="/categories" 
                    className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 text-white" />
                </Link>
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-3xl">
                        {category.name.charAt(0)}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white">{category.name}</h1>
                        <p className="text-zinc-400">{songs.length} songs</p>
                    </div>
                </div>
            </div>

            {/* Play All Button */}
            {songs.length > 0 && (
                <button
                    onClick={handlePlayAll}
                    className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-full text-white font-medium mb-8 transition-colors"
                >
                    <Play className="w-5 h-5 fill-current" />
                    Play All
                </button>
            )}

            {/* Songs List */}
            <section className="mb-10">
                <h2 className="text-xl font-semibold text-white mb-4">Songs</h2>
                {songs.length === 0 ? (
                    <p className="text-zinc-500">No songs in this category yet.</p>
                ) : (
                    <div className="space-y-2">
                        {songs.map((song, index) => (
                            <div
                                key={song.id}
                                onClick={() => {
                                    setQueue(songs);
                                    playSong(song);
                                }}
                                className="flex items-center gap-4 p-3 rounded-lg hover:bg-zinc-800/50 cursor-pointer group transition-colors"
                            >
                                <span className="w-8 text-center text-zinc-500 group-hover:hidden">
                                    {index + 1}
                                </span>
                                <Play className="w-4 h-4 text-white hidden group-hover:block ml-2" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-white font-medium truncate">{song.title}</p>
                                    <p className="text-zinc-400 text-sm truncate">{song.artistName}</p>
                                </div>
                                <span className="text-zinc-500 text-sm">
                                    {formatDuration(song.duration)}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Contributing Artists */}
            {artists.length > 0 && (
                <section>
                    <h2 className="text-xl font-semibold text-white mb-4">Contributing Artists</h2>
                    <div className="flex flex-wrap gap-4">
                        {artists.map((artist) => artist && (
                            <Link
                                key={artist.id}
                                to={`/artist/${artist.id}`}
                                className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-zinc-800/50 transition-colors"
                            >
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center text-2xl text-white font-bold overflow-hidden">
                                    {artist.image ? (
                                        <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                                    ) : (
                                        artist.name.charAt(0)
                                    )}
                                </div>
                                <span className="text-white text-sm font-medium text-center">
                                    {artist.name}
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
