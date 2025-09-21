import React, { use, useEffect, useState } from 'react';
import Bottls from './bottls';
import { AddLocalstorage, getLocalStorage } from './localStor';

const Bottl = ({ bottleFrech }) => {

    const [bottleDetails, setBottleDetails] = useState([]);
    const allbbottle = use(bottleFrech)
    const storedCart = [];


    useEffect(() => {
        const getStort = getLocalStorage()
        for (const id of getStort) {
            const cardBottle = allbbottle.find(bollte => bollte.id === id);
            if (cardBottle) {
                storedCart.push(cardBottle)
            }
        }

        console.log('stordcard', storedCart)
        setBottleDetails(storedCart)
    }, [allbbottle])


    const bottleHandaler = (bottle) => {
        const bottleEvaenCount = [...bottleDetails, bottle]
        setBottleDetails(bottleEvaenCount)
        AddLocalstorage(bottle.id)
    }




    return (
        <div>
            <h1>All Buttle count:{allbbottle.length}</h1>
            <p>all bottle: {bottleDetails.length}</p>

            <div className='grid grid-cols-3 gap-2.5 p-2.5'> {
                allbbottle.map(bottle =>
                    <Bottls bottle={bottle}
                        key={bottle.id}
                        bottleHandaler={bottleHandaler}>

                    </Bottls>)
            }</div>
        </div>
    );
};

export default Bottl;