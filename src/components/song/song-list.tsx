import { Play } from 'lucide-react';
import { useMusicPlayerContext } from '../../context/audio-provider';
import { Song } from '../../data/songs';
import { cn, formatDuration } from '../../lib/utils';

interface Props {
    song: Song;
    number?: number;
}

const SongList = ({ song, number }: Props) => {
    const { state, playSong } = useMusicPlayerContext();
    const isCurrentSong = state.currentSong?.id === song.id;

    return (
        <div
            className={cn(
                'flex items-center gap-4 p-2 rounded-md cursor-pointer group',
                'hover:bg-muted transition-colors',
                isCurrentSong && 'bg-muted'
            )}
            onClick={() => playSong(song)}
        >
            <div className="w-8 text-center text-sm">
                {number && !isCurrentSong && <span className="group-hover:hidden">{number}</span>}
                {!isCurrentSong && <Play className="size-4 hidden group-hover:block text-primary" />}
                {isCurrentSong && <div className="w-4 h-4 bg-primary rounded animate-pulse" />}
            </div>

            <div className="flex-1">
                <h4 className={cn(
                    'font-medium line-clamp-1',
                    isCurrentSong && 'text-primary'
                )}>
                    {song.title}
                </h4>
                <p className="text-sm text-muted-foreground line-clamp-1">
                    {song.artistName}
                </p>
            </div>

            <div className="text-sm text-muted-foreground">
                {formatDuration(song.duration)}
            </div>
        </div>
    );
};

export default SongList;