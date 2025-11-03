import React from 'react';
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const Team = () => {
    return (
        <div>
            <div className='text-3xl lg:text-4xl font-semibold  my-5 text-gray-700 text-center'>
                <p>Our Team</p>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-3 mx-auto lg:px-20 px-4 gap-5 py-10'>
                <div className='space-y-6'>
                    <p className='text-lg text-green-500 text-center lg:text-left'>Our Team</p>
                    <h1 className='lg:text-5xl text-3xl text-center lg:text-left font-semibold text-gray-700'>Meet Our Expert Team</h1>
                    <p className='text-gray-500'>Proin ullamcorper pretium orci. Donec necscele risque leo. Nam massa dolor imperdiet neccon sequata congue idsem. Maecenas malesuada faucibus finibus.</p>
                    <p className='text-gray-500'>Proin ullamcorper pretium orci. Donec necscele risque leo. Nam massa dolor imperdiet neccon sequata congue idsem. Maecenas malesuada faucibus finibus.
                    </p>
                    <div className='flex justify-center lg:justify-start'>
                        <p className='bg-green-500 text-white w-50 px-6 py-3  rounded-xl'><a href="">View All Members</a></p>
                    </div>
                </div>
                <div className="relative rounded-2xl overflow-visible h-[520px]">
                    <div>
                        <img className=' w-full h-[420px] overflow-hidden rounded-md object-cover' src="https://nest-frontend-v6.vercel.app/assets/imgs/page/about-6.png" alt="" />
                    </div>
                    <div className='text-center py-8 rounded-xl px-16 space-y-2 bg-white shadow-md absolute bottom-5 lg:left-22 left-14 '>
                        <p className='text-xl font-semibold text-gray-800'>H. Merina</p>
                        <p className='  text-gray-500'>CEO & Co-Founder</p>
                        <div className='flex items-center justify-center gap-1 text-green-500'>
                            <FaFacebook />
                            <FaTwitter />
                            <FaInstagramSquare />
                            <FaYoutube />
                        </div>
                    </div>
                </div>
                <div className="relative rounded-2xl  overflow-visible h-[520px]">
                    <div>
                        <img className=' w-full h-[420px] overflow-hidden rounded-md object-cover' src="https://nest-frontend-v6.vercel.app/assets/imgs/page/about-8.png" alt="" />
                    </div>
                    <div className='text-center py-8 rounded-xl px-16 space-y-2 bg-white shadow-md absolute bottom-5 lg:left-22 left-14'>
                        <p className='text-xl font-semibold text-gray-800'>Dilan specter</p>
                        <p className='  text-gray-500'>Head Engineer</p>
                        <div className='flex items-center justify-center gap-1 text-green-500'>
                            <FaFacebook />
                            <FaTwitter />
                            <FaInstagramSquare />
                            <FaYoutube />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Team;