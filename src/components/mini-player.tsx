import { Pause, Play } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useMusicPlayerContext } from '../context/audio-provider';
const MiniPlayer = () => {
    const { pathname } = useLocation();
    const { state, togglePlayPause } = useMusicPlayerContext();

    if (!state.currentSong || pathname === '/player') return null;

    return (
        <div className="absolute bottom-0 w-full z-10 p-2">
            <Link
                to="/player"
                className="flex items-center gap-3 p-3 bg-card/90 backdrop-blur border rounded-lg shadow-lg max-w-4xl mx-auto"
            >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                        {state.currentSong.title.charAt(0)}
                    </span>
                </div>

                <div className="flex-1 min-w-0">
                    <h4 className="font-medium line-clamp-1">{state.currentSong.title}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                        {state.currentSong.artistName}
                    </p>
                </div>

                <button
                    onClick={(e) => {
                        e.preventDefault();
                        togglePlayPause();
                    }}
                    className="p-2 hover:bg-muted rounded-full"
                    disabled={!state.isReady}
                >
                    {state.isPlaying ? <Pause className="size-5" /> : <Play className="size-5" />}
                </button>

                <div
                    className="absolute bottom-0 left-0 h-1 bg-primary rounded-b-lg transition-all"
                    style={{ 
                        width: `${(state.progress / state.currentSong.duration) * 100}%` 
                    }}
                />
            </Link>
        </div>
    );
};

export default MiniPlayer;