import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router";

const Featured = () => {
    const [features, setFeatures] = useState([]);
    const sliderRef = useRef(null);

    useEffect(() => {
        fetch("/featured.json")
            .then(res => res.json())
            .then(data => setFeatures(data));
    }, []);

    const scrollRight = () => {
        sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });
    };

    const scrollLeft = () => {
        sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
    };

    return (
        <div className="container mx-auto px-4 lg:px-10 py-6 relative">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-10">
                    <h2 className="text-3xl text-gray-800 font-bold">Featured Categories</h2>
                    <div className="flex items-center gap-4 text-lg ">
                        <p className="hover:text-green-500"><Link to={"/Common"}>coffee & milks</Link></p>
                        <p className="hover:text-green-500"><Link to={"/Common"}>coffee & tea</Link></p>
                        <p className="hover:text-green-500"><Link to={"/Common"}>pet foods</Link></p>
                        <p className="hover:text-green-500"><Link to={"/Common"}>vegatables</Link></p>

                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={scrollLeft}
                        className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
                    >
                        ◀
                    </button>
                    <button
                        onClick={scrollRight}
                        className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
                    >
                        ▶
                    </button>
                </div>
            </div>

            <div
                ref={sliderRef}
                className="flex gap-4 overflow-hidden scroll-smooth no-scrollbar"
            >
                {features.map((feature, i) => (
                    <Link to={"/Common"}>
                        <div
                            key={i}
                            className="min-w-[130px] bg-white rounded-2xl p-4 h-full text-center shadow-sm hover:shadow-lg transition"
                            style={{ background: feature.bg }}
                        >
                            <img
                                src={feature.image}
                                className="w-20 h-20 object-contain mx-auto mb-2"
                                alt={feature.title}
                            />
                            <h3 className="font-semibold">{feature.title}</h3>
                            <p className="text-sm text-gray-500">{feature.items}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Featured;
