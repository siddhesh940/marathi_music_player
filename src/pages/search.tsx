import { Play, Search as SearchIcon } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useAudio } from '../context/audio-provider';
import { artists } from '../data/artists';
import { categories } from '../data/categories';
import { searchSongs } from '../data/songs';

export default function Search() {
    const [query, setQuery] = useState('');
    const { playSong, setQueue } = useAudio();

    const filteredSongs = query.trim() ? searchSongs(query) : [];
    const filteredArtists = query.trim() 
        ? artists.filter(a => a.name.toLowerCase().includes(query.toLowerCase()))
        : [];
    const filteredCategories = query.trim()
        ? categories.filter(c => c.name.toLowerCase().includes(query.toLowerCase()))
        : [];

    const hasResults = filteredSongs.length > 0 || filteredArtists.length > 0 || filteredCategories.length > 0;

    const formatDuration = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="p-6">
            {/* Search Input */}
            <div className="relative mb-8">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <input
                    type="text"
                    placeholder="Search songs, artists, or categories..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-zinc-800 border border-zinc-700 rounded-full text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
            </div>

            {/* No query state */}
            {!query.trim() && (
                <div className="text-center py-16">
                    <SearchIcon className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
                    <h2 className="text-xl font-semibold text-white mb-2">Search Marathi Music</h2>
                    <p className="text-zinc-400">Find your favorite songs, artists, and categories</p>
                </div>
            )}

            {/* No results state */}
            {query.trim() && !hasResults && (
                <div className="text-center py-16">
                    <p className="text-zinc-400">No results found for "{query}"</p>
                </div>
            )}

            {/* Results */}
            {hasResults && (
                <div className="space-y-10">
                    {/* Songs Results */}
                    {filteredSongs.length > 0 && (
                        <section>
                            <h2 className="text-xl font-semibold text-white mb-4">Songs</h2>
                            <div className="space-y-2">
                                {filteredSongs.map((song, index) => (
                                    <div
                                        key={song.id}
                                        onClick={() => {
                                            setQueue(filteredSongs);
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
                                            <p className="text-zinc-400 text-sm truncate">{song.artistName}</p>
                                        </div>
                                        <span className="text-zinc-500 text-sm">
                                            {formatDuration(song.duration)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Artists Results */}
                    {filteredArtists.length > 0 && (
                        <section>
                            <h2 className="text-xl font-semibold text-white mb-4">Artists</h2>
                            <div className="flex flex-wrap gap-4">
                                {filteredArtists.map((artist) => (
                                    <Link
                                        key={artist.id}
                                        to={`/artist/${artist.id}`}
                                        className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-zinc-800/50 transition-colors"
                                    >
                                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center text-3xl text-white font-bold overflow-hidden">
                                            {artist.image ? (
                                                <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                                            ) : (
                                                artist.name.charAt(0)
                                            )}
                                        </div>
                                        <span className="text-white font-medium text-center">
                                            {artist.name}
                                        </span>
                                        <span className="text-zinc-500 text-sm">Artist</span>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Categories Results */}
                    {filteredCategories.length > 0 && (
                        <section>
                            <h2 className="text-xl font-semibold text-white mb-4">Categories</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {filteredCategories.map((category) => (
                                    <Link
                                        key={category.id}
                                        to={`/category/${category.id}`}
                                        className="group relative overflow-hidden rounded-lg aspect-square bg-gradient-to-br from-zinc-800 to-zinc-900 hover:from-purple-900/50 hover:to-zinc-900 transition-all duration-300"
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
                    )}
                </div>
            )}
        </div>
    );
}
