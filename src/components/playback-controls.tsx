import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { useMusicPlayerContext } from '../context/audio-provider';
import { Button } from './ui/button';

const PlaybackControls = () => {
    const { state, togglePlayPause, playNext, playPrevious } = useMusicPlayerContext();

    return (
        <div className="flex items-center justify-center gap-4">
            <Button size="icon" variant="ghost" onClick={playPrevious}>
                <SkipBack className="size-5" />
            </Button>

            <Button
                size="icon"
                variant="default"
                onClick={togglePlayPause}
                className="rounded-full w-12 h-12"
                disabled={!state.isReady}
            >
                {state.isPlaying ? <Pause className="size-6" /> : <Play className="size-6" />}
            </Button>

            <Button size="icon" variant="ghost" onClick={playNext}>
                <SkipForward className="size-5" />
            </Button>
        </div>
    );
};

export default PlaybackControls;