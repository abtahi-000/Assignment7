import React from 'react';

const Hero = () => {
    return (
        <div>
           <div className="hero h-[500px] place-items-start"
        style={{
        backgroundImage:
        "url('/image/Banner-min.jpg')",
        }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content  m-33">
    <div className='flex justify-start'>
        <div className="w-[400px]  ">
        <h1 className="mb-5 text-5xl font-bold">See The Camera</h1>
        <p className="mb-5">
            Techniques like lighting, composition, and manual settings that matter more than gear
        </p>
        <button className="btn bg-white text-black px-20">Explore Auctions</button>
        </div>
    </div>
  </div>
</div> 
        </div>
    );
};

export default Hero;