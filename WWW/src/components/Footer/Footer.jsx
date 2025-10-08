import React from 'react';

const Footer = () => {
    return (
        <div>
            <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10">
    <div className='flex gap-2'>
        <h2 className='text-blue-700 text-3xl font-bold'>Auction</h2>
        <h2 className='text-amber-500 text-3xl font-bold'>Gallery</h2>
    </div>
  <nav className="grid grid-flow-col gap-4 font-bold">
    <a className="link link-hover font-bold">Bid</a>
    <a className="link link-hover font-bold">Win.</a>
    <a className="link link-hover font-bold">Own.</a>
  </nav>
  <nav>
    <div className="grid grid-flow-col gap-4">
      <a className='font-bold'>
       Home
      </a>
      <a className='font-bold'>
       Auctions
      </a>
      <a className='font-bold'>
        Categories
      </a>
      <a className='font-bold'>
        How to works
      </a>
    </div>
  </nav>
  <aside>
    <p className='text-xl'>© 2025 AuctionHub. All right reserved.</p>
  </aside>
</footer>
        </div>
    );
};

export default Footer;