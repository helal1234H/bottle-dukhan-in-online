import React from 'react';

const Bottls = ({ bottle, bottleHandaler }) => {
    const { name, img, price } = bottle


    return (
        <div >
            <div className=' border-2 border-blue-600 p-3'>
                <p><img src={img} className='h-[250px]' alt="" /></p>
                <p>name{name}</p>
                <p>Price:  ${price}</p>


                <button onClick={() => bottleHandaler(bottle)}>By NoW</button>

            </div>
        </div>
    );
};

export default Bottls;