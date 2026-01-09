import { formatDuration } from '../lib/utils';
import { Slider } from './ui/slider';

interface Props {
    currentTime: number;
    duration: number;
    onSeek: (value: number) => void;
}

const ProgressBar = ({ currentTime, duration, onSeek }: Props) => {
    return (
        <div className="space-y-2">
            <Slider
                value={[currentTime]}
                max={duration}
                step={1}
                onValueChange={([value]) => onSeek(value)}
                className="w-full"
            />
            
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>{formatDuration(currentTime)}</span>
                <span>{formatDuration(duration)}</span>
            </div>
        </div>
    );
};

export default ProgressBar;