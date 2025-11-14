import React from 'react';
import HomeSlide from './HomeComponents/HomeSlide';
import NormalCard from './HomeComponents/NormalCard';
import HomeProducts from './HomeComponents/HomeProducts/HomeProducts';
import SmallCard from './HomeComponents/SmallCard';
import HomeLastPart from './HomeComponents/HomeLastPart';
import Featured from './HomeComponents/Featured';
import Deals from './HomeComponents/Deals';

const Home = () => {
    return (
        <div>
            <HomeSlide></HomeSlide>
            <Featured></Featured>
            <NormalCard></NormalCard>
            <HomeProducts></HomeProducts>
            <Deals></Deals>
            <SmallCard></SmallCard>
            <HomeLastPart></HomeLastPart>
        </div>
    );
};

export default Home;