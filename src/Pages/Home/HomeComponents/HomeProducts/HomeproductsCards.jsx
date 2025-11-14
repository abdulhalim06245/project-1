import React from 'react';
import ProductCrad1 from '../../../../Components/Shared/ProductCrad1';

const HomeproductsCards = ({ products }) => {
    return (
        <div className='grid grid-cols-1 lg:grid-cols-5 container mx-auto px-6 gap-5 mb-10'>
            {
                products.map((product, index) => 
                    index < 10 ? <ProductCrad1 key={product.id} product={product} /> : null
                )
            }
        </div>
    );
};

export default HomeproductsCards;
