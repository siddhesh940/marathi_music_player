import { useCallback, useEffect, useRef, useState } from 'react';
import { Song, songs as allSongs } from '../data/songs';

export interface PlayerState {
    isPlaying: boolean;
    currentSong: Song | null;
    currentIndex: number;
    progress: number;
    isReady: boolean;
    queue: Song[];
}

export const useMusicPlayer = () => {
    const [state, setState] = useState<PlayerState>({
        isPlaying: false,
        currentSong: allSongs[0] || null,
        currentIndex: 0,
        progress: 0,
        isReady: false,
        queue: allSongs,
    });

    const audioRef = useRef<HTMLAudioElement>(null);

    const updateState = (updates: Partial<PlayerState>) => {
        setState(prev => ({ ...prev, ...updates }));
    };

    const setQueue = useCallback((songs: Song[]) => {
        updateState({ queue: songs });
    }, []);

    const playSong = useCallback((song: Song) => {
        setState(prev => {
            const index = prev.queue.findIndex(s => s.id === song.id);
            return {
                ...prev,
                currentSong: song,
                currentIndex: index >= 0 ? index : 0,
                isPlaying: true,
                progress: 0,
            };
        });
    }, []);

    const togglePlayPause = () => {
        updateState({ isPlaying: !state.isPlaying });
    };

    const playNext = () => {
        const nextIndex = (state.currentIndex + 1) % state.queue.length;
        if (state.queue[nextIndex]) {
            playSong(state.queue[nextIndex]);
        }
    };

    const playPrevious = () => {
        const prevIndex = state.currentIndex === 0 ? state.queue.length - 1 : state.currentIndex - 1;
        if (state.queue[prevIndex]) {
            playSong(state.queue[prevIndex]);
        }
    };

    const handleSeek = (value: number) => {
        if (audioRef.current) {
            audioRef.current.currentTime = value;
            updateState({ progress: value });
        }
    };

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        if (state.isPlaying) {
            audio.play().catch(console.error);
        } else {
            audio.pause();
        }
    }, [state.isPlaying]);

    return {
        state,
        audioRef,
        playSong,
        setQueue,
        togglePlayPause,
        playNext,
        playPrevious,
        handleSeek,
        updateState,
    };
};

export default useMusicPlayer;