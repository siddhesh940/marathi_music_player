import PlaybackControls from '../components/playback-controls';
import ProgressBar from '../components/progress-bar';
import { Card } from '../components/ui/card';
import { useMusicPlayerContext } from '../context/audio-provider';

const Player = () => {
    const { state, handleSeek } = useMusicPlayerContext();

    if (!state.currentSong) {
        return (
            <div className="flex items-center justify-center h-64">
                <p className="text-muted-foreground">No song selected</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8 mt-8">
            <Card className="p-8">
                <div className="text-center space-y-6">
                    <div className="w-48 h-48 mx-auto bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                        <span className="text-white text-6xl font-bold">
                            {state.currentSong.title.charAt(0)}
                        </span>
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold">{state.currentSong.title}</h1>
                        <p className="text-muted-foreground text-lg">{state.currentSong.artistName}</p>
                    </div>

                    <ProgressBar
                        currentTime={state.progress}
                        duration={state.currentSong.duration}
                        onSeek={handleSeek}
                    />

                    <PlaybackControls />
                </div>
            </Card>
        </div>
    );
};

export default Player;