import React, { useEffect, useState } from "react";

const Provide = () => {
  const [provide, setProvide] = useState([]);

  useEffect(() => {
    fetch("provide.json")
      .then((res) => res.json())
      .then((data) => setProvide(data));
  }, []);

  return (
    <div className="bg-base-100 py-10">
      <h2 className="text-4xl font-semibold text-center text-gray-700 mb-8">What We Provide</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6  space-y-5 px-4 lg:px-24 md:px-10">
        {provide.map((item, index) => (
          <div
            key={index}
            className="card bg-white shadow-md hover:shadow-lg transition-all border border-gray-200 duration-300 rounded-2xl px-8 py-16 text-center"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-24 h-24 mx-auto mb-4"
            />
            <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{item.description}</p>

            <p className="text-green-500 hover:text-orange-400 mt-4">Read More</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Provide;
