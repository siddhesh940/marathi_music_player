import { createContext, useContext, useEffect, useMemo } from 'react';
import { useMusicPlayer } from '../hooks/use-music-player';

type MusicPlayerContextType = ReturnType<typeof useMusicPlayer>;

const MusicPlayerContext = createContext<MusicPlayerContextType | null>(null);

export const AudioProvider = ({ children }: { children: React.ReactNode }) => {
    const musicPlayer = useMusicPlayer();
    const { state, audioRef, updateState } = musicPlayer;

    const handleTimeUpdate = (e: React.SyntheticEvent<HTMLAudioElement>) => {
        const currentTime = Math.floor(e.currentTarget.currentTime);
        updateState({ progress: currentTime });
    };

    const handleCanPlay = () => {
        updateState({ isReady: true });
    };

    const handleEnded = () => {
        musicPlayer.playNext();
    };

    useEffect(() => {
        if (state.currentSong) {
            document.title = `${state.currentSong.title} - Marathi Music`;
        }
    }, [state.currentSong]);

    const audioElement = useMemo(() => {
        if (!state.currentSong) return null;

        return (
            <audio
                ref={audioRef}
                src={state.currentSong.audio}
                onTimeUpdate={handleTimeUpdate}
                onCanPlay={handleCanPlay}
                onEnded={handleEnded}
                className="hidden"
            />
        );
    }, [state.currentSong]);

    return (
        <MusicPlayerContext.Provider value={musicPlayer}>
            {audioElement}
            {children}
        </MusicPlayerContext.Provider>
    );
};

export const useMusicPlayerContext = () => {
    const context = useContext(MusicPlayerContext);
    if (!context) {
        throw new Error('useMusicPlayerContext must be used within AudioProvider');
    }
    return context;
};

// Alias for convenience
export const useAudio = useMusicPlayerContext;