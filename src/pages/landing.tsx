import { Music, Rocket } from 'lucide-react';
import { Link } from 'react-router';
import { AnimatedGradientText } from '../components/ui/animated-gradient-text';
import { AnimatedGridPattern } from '../components/ui/animated-grid-pattern';
import { cn } from '../lib/utils';

const LandingPage = () => {
    return (
        <div className="min-h-dvh text-center flex items-center justify-center p-4 relative">
            <AnimatedGridPattern
                width={35}
                height={35}
                maxOpacity={0.2}
                className={'[mask-image:linear-gradient(to_top,#fff9,transparent)]'}
            />
            <div className="max-w-5xl z-20 md:-translate-y-6">
                <div className="z-10 flex items-center justify-center mb-8">
                    <AnimatedGradientText>
                        🎵 <hr className="mx-2 h-4 w-px shrink-0 bg-gray-300 " />{' '}
                        <span
                            className={cn(
                                `inline animate-gradient gradient bg-[length:var(--bg-size)_100%] bg-clip-text text-transparent`
                            )}
                        >
                            Marathi Music Website
                        </span>
                    </AnimatedGradientText>
                </div>
                <h1 className="text-3xl md:text-7xl font-bold mb-4">
                    <span className="text-gradient">मराठी</span> Music
                </h1>

                <p className="text-muted-foreground max-w-2xl text-base md:text-2xl mx-auto">
                    Discover and enjoy the best Marathi songs. From romantic melodies to devotional bhajans.
                </p>

                <div className="flex gap-x-6 gap-y-4 flex-col md:flex-row max-w-lg mx-auto mt-20">
                    <Link
                        to={'/home'}
                        className="text-sm md:text-base gradient inline-block text-white py-2.5 px-10 rounded-full font-semibold w-full"
                    >
                        <Rocket className="size-5 inline mr-2" /> Start Listening!
                    </Link>

                    <Link
                        to={'/categories'}
                        className="text-sm md:text-base bg-muted inline-block text-white py-2.5 px-10 rounded-full font-semibold w-full text-foreground/75 border border-muted-foreground/25"
                    >
                        <Music className="size-5 inline mr-2" /> Browse Categories
                    </Link>
                </div>
            </div>

            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs md:text-sm font-semibold text-muted-foreground w-full text-center">
                Your Destination for Marathi Music
            </p>
        </div>
    );
};

export default LandingPage;
