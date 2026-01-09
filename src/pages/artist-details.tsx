import { ArrowLeft, Play } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { useAudio } from '../context/audio-provider';
import { getArtistById } from '../data/artists';
import { getSongsByArtist } from '../data/songs';

export default function ArtistDetails() {
    const { id } = useParams<{ id: string }>();
    const { playSong, setQueue } = useAudio();
    
    const artist = id ? getArtistById(id) : null;
    const songs = id ? getSongsByArtist(id) : [];

    if (!artist) {
        return (
            <div className="p-6 text-center">
                <p className="text-zinc-400">Artist not found</p>
                <Link to="/home" className="text-purple-400 hover:underline mt-4 inline-block">
                    Back to Home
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
                    to="/home" 
                    className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 text-white" />
                </Link>
            </div>

            {/* Artist Info */}
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6 mb-8">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-6xl text-white font-bold shadow-2xl overflow-hidden">
                    {artist.image ? (
                        <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                    ) : (
                        artist.name.charAt(0)
                    )}
                </div>
                <div className="text-center md:text-left">
                    <p className="text-zinc-400 text-sm uppercase tracking-wider mb-2">Artist</p>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{artist.name}</h1>
                    <p className="text-zinc-400">{songs.length} songs</p>
                </div>
            </div>

            {/* Play All Button */}
            {songs.length > 0 && (
                <button
                    onClick={handlePlayAll}
                    className="flex items-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-500 rounded-full text-white font-medium mb-8 transition-colors"
                >
                    <Play className="w-6 h-6 fill-current" />
                    Play All
                </button>
            )}

            {/* Songs List */}
            <section>
                <h2 className="text-xl font-semibold text-white mb-4">Popular Songs</h2>
                {songs.length === 0 ? (
                    <p className="text-zinc-500">No songs available yet.</p>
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
                                <div className="w-12 h-12 rounded bg-zinc-800 flex items-center justify-center overflow-hidden">
                                    {song.cover ? (
                                        <img src={song.cover} alt={song.title} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-zinc-600 text-lg">🎵</span>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-white font-medium truncate">{song.title}</p>
                                    <p className="text-zinc-400 text-sm truncate">{artist.name}</p>
                                </div>
                                <span className="text-zinc-500 text-sm">
                                    {formatDuration(song.duration)}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
