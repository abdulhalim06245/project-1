import React from 'react';

const Nest = () => {
    return (
        <div>
            <div className='flex flex-col lg:flex-row items-center justify-between py-10 container mx-auto px-6 lg:px-20'>
                
                <div className='flex-1 mb-6 lg:mb-0'>
                    <img 
                        className='w-full lg:w-[600px] rounded-md mx-auto lg:mx-0' 
                        src="https://nest-frontend-v6.vercel.app/assets/imgs/page/about-1.png" 
                        alt="" 
                    />
                </div>

                <div className='flex-1 space-y-5 text-center lg:text-left'>
                    <h1 className='text-3xl lg:text-4xl font-bold'>Welcome to Nest</h1>
                    
                    <p className='text-gray-500'>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate id est laborum.
                    </p>

                    <p className='text-gray-500'>
                        Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos interpre.Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante Etiam sit amet orci eget. Quis commodo odio aenean sed adipiscing. Turpis massa tincidunt dui ut ornare lectus. Auctor elit sed vulputate mi sit amet. Commodo consequat. Duis aute irure dolor in reprehenderit in voluptate id est laborum.
                    </p>

                    <div className='flex flex-col lg:flex-row items-center lg:items-start gap-4'>
                        <img 
                            className='w-[240px] h-[200px] rounded-md object-cover' 
                            src="https://nest-frontend-v6.vercel.app/assets/imgs/shop/thumbnail-4.jpg" 
                            alt="" 
                        />
                        <img 
                            className='w-[240px] h-[200px] rounded-md object-cover' 
                            src="https://nest-frontend-v6.vercel.app/assets/imgs/shop/thumbnail-2.jpg" 
                            alt="" 
                        />
                        <img 
                            className='w-[240px] h-[200px] rounded-md object-cover' 
                            src="https://nest-frontend-v6.vercel.app/assets/imgs/shop/thumbnail-3.jpg" 
                            alt="" 
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Nest;
