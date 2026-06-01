import './App.css';
import { Routes, Route } from 'react-router-dom';

import Navigation from "./components/Navigation/Navigation.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import BlogpostPage from "./pages/blogpost/BlogpostPage.jsx";
import OverviewPage from "./pages/overview/OverviewPage.jsx";
import ErrorPage from "./pages/error/ErrorPage.jsx";
import BlogpostDetail from "./pages/blogpostDetail/BlogpostDetail.jsx";

function App() {
    return (
        <>
            <Navigation/>
            <Routes>
                <Route path="/" element={<HomePage />}/>
                <Route path="/overview" element={<OverviewPage />}/>
                <Route path="/new-blogpost" element={<BlogpostPage />}/>
                <Route path="*" element={<ErrorPage />}/>

                <Route path="/new-blogpost/:newpost" element={<BlogpostDetail/>} />
            </Routes>
        </>
    )
}

export default App
