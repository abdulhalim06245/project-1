import React from 'react';

const Performance = () => {
    return (
        <div>
            <div className='mb-10'>
                <div className='grid grid-cols-1 lg:grid-cols-2 mx-auto lg:px-20 px-4 lg:gap-8 py-10'>
                    <div>
                        <img src="https://nest-frontend-v6.vercel.app/assets/imgs/page/about-5.png" alt="" />
                    </div>
                    <div className='lg:space-y-10 space-y-4'>
                        <h4 className='text-2xl text-gray-400 pt-20 text-center lg:text-left'>Our Performance</h4>
                        <h1 className='lg:text-5xl text-3xl text-center lg:text-left font-semibold text-gray-700'>Your Partner for <br /> e-commerce grocery <br /> solution</h1>
                        <p className='text-gray-500  text-center lg:text-left'>Ed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto</p>
                        <p className='text-gray-500  text-center lg:text-left'>Pitatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia</p>
                    </div>
                </div>
                <div className='grid grid-cols-1 lg:grid-cols-3 mx-auto lg:px-20 px-4 gap-4 lg:gap-26'>
                    <div className='space-y-4 text-center lg:text-left'>
                        <h4 className='text-3xl font-semibold text-gray-700 '>Our History</h4>
                        <p className='text-gray-400'>Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in. ellus eros donec ac odio orci ultrices in.</p>
                    </div>
                    <div className='space-y-4 text-center lg:text-left'>
                        <h4 className='text-3xl font-semibold text-gray-700 '>Who we are</h4>
                        <p className='text-gray-400'>Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in. ellus eros donec ac odio orci ultrices in.</p>
                    </div>
                    <div className='space-y-4 text-center lg:text-left'>
                        <h4 className='text-3xl font-semibold text-gray-700 '>Our Mission</h4>
                        <p className='text-gray-400'>Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in. ellus eros donec ac odio orci ultrices in.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Performance;