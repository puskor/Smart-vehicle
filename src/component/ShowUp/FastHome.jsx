import React from 'react';
import HeroCarousel from './HeroCarousel';
import NavBar from '../Nav/NavBar';

const FastHome = () => {
    return (
        <div>
            <div>
                <NavBar></NavBar>
            </div>



            <HeroCarousel></HeroCarousel>
        </div>
    );
};

export default FastHome;