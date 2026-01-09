import { Link } from 'react-router';
import { categories } from '../data/categories';

export default function Categories() {
    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-white mb-6">Categories</h1>
            <p className="text-zinc-400 mb-8">Explore Marathi music by category</p>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4">
                {categories.map((category) => (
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
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                ))}
            </div>
        </div>
    );
}
