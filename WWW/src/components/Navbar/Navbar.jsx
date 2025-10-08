import React from 'react';

const Navbar = () => {
    return (
        <div>
<div className="navbar bg-base-100 shadow-sm relative">
  {/* Left: Logo */}
  <div className="flex-1 ml-25 ">
    <div className='flex gap-2'>
    <h2 className='text-blue-700 text-3xl font-bold'>Auction</h2>
    <h2 className='text-amber-500 text-3xl font-bold'>Gallery</h2>
    </div>
  </div>

  {/* Center: Centered Navigation Menu */}
  <div className="absolute left-1/2 transform -translate-x-1/2">
    <ul className="menu menu-horizontal px-1 gap-4">
      <li><a className='text-xl font-semibold'>Home</a></li>
      <li><a className='text-xl font-semibold'>Auctions</a></li>
      <li><a className='text-xl font-semibold'>Categories</a></li>
      <li><a className='text-xl font-semibold'>How It Works</a></li>
    </ul>
  </div>

  {/* Right: Cart and Avatar */}
  <div className="flex-none">
    {/* Cart dropdown */}
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
        <div className="indicator mr-15">
        <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="50" viewBox="0 0 24 24">
            <path d="M 12 2 C 11.172 2 10.5 2.672 10.5 3.5 L 10.5 4.1953125 C 7.9131836 4.862095 6 7.2048001 6 10 L 6 16 L 4 18 L 4 19 L 10.269531 19 A 2 2 0 0 0 10 20 A 2 2 0 0 0 12 22 A 2 2 0 0 0 14 20 A 2 2 0 0 0 13.728516 19 L 20 19 L 20 18 L 18 16 L 18 10 C 18 7.2048001 16.086816 4.862095 13.5 4.1953125 L 13.5 3.5 C 13.5 2.672 12.828 2 12 2 z M 12 6 C 14.206 6 16 7.794 16 10 L 16 16 L 16 16.828125 L 16.171875 17 L 7.828125 17 L 8 16.828125 L 8 16 L 8 10 C 8 7.794 9.794 6 12 6 z"></path>
        </svg>
        <span className="badge badge-sm indicator-item mt-2 mr-0.5">8</span>
        </div>
      </div>
    </div>

    {/* Avatar */}
    <div className="dropdown dropdown-end mr-25">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img alt="user avatar" src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
    </div>
  </div>
</div>






        </div>
    );
};

export default Navbar;