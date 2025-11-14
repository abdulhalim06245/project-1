import React from 'react';
import { Link } from 'react-router';

const normalCards = [
  {
    title: "Everyday fresh and clean with our products",
    button: "Shop Now",
    img: "https://nest-frontend-v6.vercel.app/assets/imgs/banner/banner-1.png",
  },
  {
    title: "Make your Breakfast Healthy & Easy",
    button: "Shop now",
    img: "https://nest-frontend-v6.vercel.app/assets/imgs/banner/banner-2.png",
  },
  {
    title: "The Best Organic Products in Online",
    button: "Buy Juice",
    img: "https://nest-frontend-v6.vercel.app/assets/imgs/banner/banner-3.png",
  },
];

const NormalCard = () => {
  return (
    <div className="grid md:grid-cols-3 gap-6 container mx-auto px-12 mb-10">
      {normalCards.map((card) => (
        <div className="relative rounded-2xl overflow-hidden">
          <img src={card.img} className="w-full h-full object-cover" />
          <div className="absolute top-12 left-10 max-w-[200px]">
            <h2 className="text-xl lg:text-2xl font-semibold text-gray-800 leading-relaxed mb-1 lg:mb-3">
              {card.title}
            </h2>
            <Link to={"/Common"}>
              <button className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg text-sm">
                {card.button}
              </button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NormalCard;
