import React from 'react';
import First from './ContactComponents/First';
import Second from './ContactComponents/Second';
import Form from './ContactComponents/Form';
import LastPart from '../About/AboutComponents/LastPart';


const Contact = () => {
    return (
        <div>
            <div>
                <First></First>
                <Second></Second>
                <Form></Form>
                <LastPart></LastPart>
            </div>
        </div>
    );
};

export default Contact;