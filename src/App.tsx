import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Route, Routes } from 'react-router';
import { AudioProvider } from './context/audio-provider';
import DashboardLayout from './layout/dashboard-layout';
import ArtistDetails from './pages/artist-details';
import Categories from './pages/categories';
import CategoryDetails from './pages/category-details';
import Home from './pages/home';
import LandingPage from './pages/landing';
import Player from './pages/player';
import Search from './pages/search';

function App() {
    return (
        <AudioProvider>
            <BrowserRouter>
                <Routes>
                    <Route index element={<LandingPage />} />

                    <Route element={<DashboardLayout />}>
                        <Route path="home" element={<Home />} />
                        <Route path="categories" element={<Categories />} />
                        <Route path="category/:id" element={<CategoryDetails />} />
                        <Route path="artist/:id" element={<ArtistDetails />} />
                        <Route path="search" element={<Search />} />
                        <Route path="player" element={<Player />} />
                    </Route>
                </Routes>
                <Toaster />
            </BrowserRouter>
        </AudioProvider>
    );
}

export default App;
