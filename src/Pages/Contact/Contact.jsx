import React from 'react';
import First from './ContactComponents/First';
import Second from './ContactComponents/Second';
import Form from './ContactComponents/Form';
import Last from './ContactComponents/last';

const Contact = () => {
    return (
        <div>
            <div>
                <First></First>
                <Second></Second>
                <Form></Form>
                <Last></Last>
            </div>
        </div>
    );
};

export default Contact;