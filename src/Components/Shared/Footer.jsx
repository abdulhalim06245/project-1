import React from 'react';
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaHeadphones } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { FaClock } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";
import { FaFacebook } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
<FaInstagram />

const Footer = () => {
    return (
        <div>
            <div className='grid grid-cols-2 lg:grid-cols-5 mx-auto  gap-6 px-4 pb-5'>
                <div>
                    <div className='space-y-4'>
                        <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/logo.svg" alt="" />
                        <p>Awesome grocery store website template</p>
                        <div className='flex items-center gap-1'>
                            <FaMapMarkerAlt className='text-2xl' />
                            <p>Address: 5171 W Campbell Ave undefined Kent, Utah 53127 United States</p>
                        </div>
                        <div className='flex items-center gap-1'>
                            <FaHeadphones />
                            <p>Call Us:(+91) - 540-025-124553</p>
                        </div>
                        <div className='flex items-center gap-1'>
                            <CiMail />
                            <p>Email:sale@Nest.com</p>
                        </div>
                        <div className='flex items-centergap-1'>
                            <FaClock />
                            <p>Hours:10:00 - 18:00, Mon - Sat</p>
                        </div>
                    </div>
                </div>
                <div className='space-y-4'>
                    <h2 className='text-xl font-bold'>Company</h2>
                    <p><a href="">About us</a></p>
                    <p><a href="">Delivary Information</a></p>
                    <p><a href="">Privacy Policy</a></p>
                    <p><a href="">terms & condition</a></p>
                    <p><a href="">Contact us</a></p>
                    <p><a href="">Support Center</a></p>
                    <p><a href="">Careers</a></p>
                </div>
                <div className='space-y-4'>
                    <h2 className='text-xl font-bold'>Account</h2>
                    <p><a href="">Sign in</a></p>
                    <p><a href="">View Cart</a></p>
                    <p><a href="">My wishlist</a></p>
                    <p><a href="">Track My Order</a></p>
                    <p><a href="">help Details</a></p>
                    <p><a href="">Shipping ticket</a></p>
                    <p><a href="">Compare Products</a></p>
                </div>
                <div className='space-y-4'>
                    <h2 className='text-xl font-bold'>Corporate</h2>
                    <p><a href="">Become a bendor</a></p>
                    <p><a href="">Affiliate Program</a></p>
                    <p><a href="">farm business</a></p>
                    <p><a href="">farm Career</a></p>
                    <p> <a href="">Our Suppliers</a></p>
                    <p><a href="">Accessabilty</a></p>
                    <p><a href="">promotions</a></p>
                </div>
                <div className='space-y-4'>
                    <h2 className='text-xl font-bold'>Popular</h2>
                    <p><a href="">Milk and flavoured milk</a></p>
                    <p><a href="">Butter and margarine</a></p>
                    <p><a href="">Eggs substituttes</a></p>
                    <p> <a href="">mermedalas</a></p>
                    <p><a href="">Sour cream</a></p>
                    <p><a href="">tea</a></p>
                    <p><a href="">Cheese</a></p>
                </div>
                <div className='space-y-4'>
                    <h2 className='text-xl font-semibold text-gray-700'>Install App From</h2>
                    <p>From app store or google play</p>
                    <div className='flex items-center gap-2'>
                        <img className='w-24' src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/app-store.jpg" alt="" />
                        <img className='w-24' src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/google-play.jpg" alt="" />
                    </div>
                    <p>secured payments gateway</p>
                    <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/payment-method.png" alt="" />
                </div>
            </div>
            <div className='flex items-center justify-between px-4 border-t border-t-green-400 pt-6 my-5'>
                <div>
                    <p>© 2024, <span className='text-green-500'>Nest</span> - HTML Ecommerce Template <br />
                        All rights reserved</p>
                </div>
                <div className='hidden lg:block'>
                    <div className=' flex items-center gap-4'>
                    <div className='flex items-center gap-3'>
                        <FiPhoneCall className='text-3xl' />
                        <div>
                            <p className='text-2xl font-bold text-green-500'>1990-6666</p>
                            <p>working 8:00 t0 22:00</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <FiPhoneCall className='text-3xl' />
                        <div>
                            <p className='text-2xl font-bold text-green-500'>1990-6666</p>
                            <p>working 8:00 t0 22:00</p>
                        </div>
                    </div>
                </div>
                </div>
                <div className='hidden lg:block'>
                    <div className='flex items-center gap-2 text-xl'>
                        <p>Follow us</p>
                        <FaFacebook />
                        <FaWhatsapp />
                        <FaTwitter />
                        <FaInstagram />
                    </div>
                    <div>
                        <p>Up to 15% discount on your first subscribe</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;