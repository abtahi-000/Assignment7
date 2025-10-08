import React, { useEffect, useState } from 'react';
import Camera from '../Camera/Camera';

const Cameras = ({loveHandle}) => {

    const [cameras, setCameras] = useState([]);
    useEffect(()=>{
        fetch('camera.json')
        .then(res => res.json())
        .then(data =>setCameras(data))
    },[])

    return (
        <>
        <div className=''>
            <h1 className='text-xl font-bold mt-5'>Active Auctions</h1>
            <p className='text-xl'>Discover and bid on extraordinary items</p>
        </div>
        <div className='grid grid-cols-2 border-2 border-black'>
            {
               cameras.map((camera,index)=> <Camera key={index} camera={camera} loveHandle={loveHandle}></Camera>)
            }
        </div>
        </>
    );
};

export default Cameras;