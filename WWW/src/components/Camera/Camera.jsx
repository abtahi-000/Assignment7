import React, { useState } from 'react';
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { toast } from 'react-toastify';

const Camera = ({ camera,loveHandle }) => {
  const [liked, setLiked] = useState(false);

const handleHeart = () => {
    if (!liked) {
      setLiked(true);            // Mark as liked
      loveHandle(camera);        // Add to favorites
    }
  };


const notifySuccess = () => toast.success('Added successfully!');

  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm h-[450px] mt-10">
        <figure className="h-[250px]">
          <img
            src={camera.image}
            alt={camera.title}
            className="object-cover w-full h-full"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title flex justify-between items-center">
            <span className="text-base font-semibold">{camera.title}</span>
            <div className="flex items-center gap-2">
              <div className="badge badge-secondary">{camera.currentBidPrice}</div>
            <span
              onClick={()=>{handleHeart();notifySuccess ();}}
              className={`cursor-pointer ${liked ? 'pointer-events-none cursor-not-allowed text-red-25' : ''}`}
            >
              {liked ? (
                <FaHeart size={24} className="text-red-500" />
              ) : (
                <FaRegHeart size={24} />
              )}
            </span>
            </div>
          </h2>
          <p className="text-sm">{camera.description}</p>
          <div className="card-actions justify-end">
            <div className="badge badge-outline -mt-16 p-4 font-semibold">Time Left: {camera.timeLeft}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Camera;
