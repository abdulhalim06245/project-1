import React from 'react';
import Nest from './AboutComponents/Nest';
import ProvideSection from './AboutComponents/Provide';
import Provide from './AboutComponents/Provide';
import Performance from './AboutComponents/Performance';
import Team from './AboutComponents/Team';
import LastPart from './AboutComponents/LastPart';

const About = () => {
    return (
        <div>
            <Nest></Nest>
            <Provide></Provide>
            <Performance></Performance>
            <Team></Team>
            <LastPart></LastPart>
        </div>
    );
};

export default About;