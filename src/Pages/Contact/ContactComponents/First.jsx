import React from 'react';

const First = () => {
    return (
        <div>
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-5 px-4 lg:px-16 lg:py-12 py-4'>
                <div className='space-y-6'>
                    <h4 className='text-2xl font-semibold text-green-400'>How can help you ?</h4>
                    <h1 className='text-5xl font-semibold text-gray-800'>Let us know how <br />we can help you</h1>
                    <p className=' text-gray-500'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                    <p className=' text-gray-500'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                </div>
                <div className='space-y-6 lg:pt-16'>
                    <h4 className='text-xl font-semibold'>01. Visit Feedback</h4>
                    <p className='text-gray-500'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo</p>
                    <h4 className='text-xl font-semibold'>03. Billing Inquiries</h4>
                    <p className='text-gray-500'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo</p>
                </div>
                <div className='space-y-6 lg:pt-16'>
                    <h4 className='text-xl font-semibold'>02. Employer Services</h4>
                    <p className='text-gray-500'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo</p>
                    <h4 className='text-xl font-semibold'>04.General Inquiries</h4>
                    <p className='text-gray-500'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo</p>
                </div>
            </div>
        </div>
    );
};

export default First;