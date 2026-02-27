import './App.css';
import React, { useEffect } from 'react';
import { Routes, Route } from "react-router-dom";

import { Main } from './pages/MainPage/Main';
import { PopUp } from './Components/PopUp/PopUp';
import { Header } from './Components/Header/Header';
import { Details } from './pages/NewsDetails/Details';
import { Footer } from './Components/Footer/Footer';

function App() {

    const [news, setNews] = React.useState([])
    const [open, setOpen] = React.useState(false);
    const [loading, setLoading] = React.useState(true)

    useEffect(() => {
        setLoading(true)
        setTimeout(() => {
            fetch('/assets/news.json')
                .then(res => {
                    if (!res.ok) {
                        throw new Error('Ошибка загрузки');
                    }
                    return res.json();
                })
                .then(data => {
                    setNews(data)
                    setLoading(false)
                })
        }, 1000)
    }, [])

    return (
        <div className="App">
            {open && <div className='popUpCenter'>
                <PopUp onClose={() => setOpen(false)} /></div>}
            <div className={open ? 'mainOpacity' : ''}>
                <Header onOpen={() => setOpen(true)} />
                <Routes>
                    <Route path='/' element={
                        <Main news={news} loading={loading} />
                    } />
                    <Route path="/news/:id" element={
                        <Details news={news} loading={loading} />
                    } />
                </Routes>
                <Footer />
            </div>
        </div>
    );
}

export default App;
