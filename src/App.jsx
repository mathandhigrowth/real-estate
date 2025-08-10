import React, { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import MainLayout from './layouts/MainLayout';
import ErrorBoundary from './components/others/ErrorBoundary';
import LandingPage from './pages/LandingPage';
import { PremiumContact } from './pages/ContactPage';

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
};

const App = () => {
    return (
        <>
            <ScrollToTop />
            <Routes>
                <Route
                    element={
                        <ErrorBoundary>
                            <MainLayout />
                        </ErrorBoundary>
                    }
                >
                    <Route path="/" index element={<LandingPage />} />
                    <Route path="/contact" index element={<PremiumContact />} />
                </Route>
            </Routes>
        </>
    )
}

export default App
