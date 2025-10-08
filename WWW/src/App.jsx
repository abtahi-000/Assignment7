import { useState } from 'react'
import './App.css'
import Cameras from './components/Cameras/Cameras'
import Footer from './components/Footer/Footer'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import { FaHeart } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { toast } from 'react-toastify';

function App() {

  const warn = () => toast.warn('Removed from favorite items!');



  const [amount, setAmount] = useState(0);
  const [showRightPanel, setShowRightPanel] = useState(true); 
  const [hearts, setHearts] = useState([]);

  const handleRemoveFavorite = (indexToRemove) => {
  const removedItem = hearts[indexToRemove];

  // Remove the item from the hearts array
  const updatedHearts = hearts.filter((_, index) => index !== indexToRemove);
  setHearts(updatedHearts);

  // Subtract price from total
  const priceToSubtract = parseFloat(removedItem.currentBidPrice.replace(/[^\d.]/g, ""));
  setAmount(prev => prev - priceToSubtract);
};


  const loveHandle = (camera)=>{
    setHearts([...hearts,camera]);

      const price = parseFloat(camera.currentBidPrice.replace(/[^\d.]/g, ""));
  // Add to total amount
    setAmount(prev => prev + price);

    setShowRightPanel(true);
  }
return (
    <div data-theme="light">
      <ToastContainer />
      <Navbar />
      <Hero />
      <div className='container flex gap-2'>
        
        {/* LEFT SECTION */}
        <div className="left-container w-[65%] ml-25">
          <Cameras loveHandle={loveHandle} />
        </div>

        {/* RIGHT SECTION */}
        {showRightPanel && (
          <div className="right-container w-[25%] mr-5 border-2 mt-19 p-2">
            <div className='flex gap-2 justify-center items-center'>
              <FaHeart size={24} className="text-red-500" />
              <h3 className='text-blue-500 text-2xl font-bold'>Fovourite Items</h3>
            </div>
            <hr className="border-blue-500 border-t-4 w-auto mt-2" />
            {hearts.length === 0 ? (
              <>
                <h1 className='text-center mt-5 font-bold mb-2'>No Favourite yet</h1>
                <p className='text-center mt-8 mb-4'>Click On heart to add Favourite</p>
                <p className='text-center'>Total Bids Amount:$0000</p>
              </>
            ) : (
            <>
              {hearts.map((heart, index) => (
                <div key={index}>
                  <div className='flex gap-5 border-2 border-black m-2 relative'>
                    {/* ❌ Cross Button */}
                        <button
                          className="absolute top-1 right-1 text-red-500 hover:text-red-700"
                          onClick={() => {handleRemoveFavorite(index);warn();}}
                        >
                          <FaTimes size={18} />
                        </button>
                    <img className='w-[120px]' src={heart.image} alt="" />
                    <div className='flex flex-col justify-center items-start'>
                      <p className=''>title: {heart.title}</p>
                      <h2>price: {heart.currentBidPrice}</h2>
                      <h2>bids: {heart.bidsCount}</h2>
                    </div>
                  </div>
                </div>
              ))}
              <h2 className='text-center font-bold text-lg mt-4'>
                Total Bids Amount: ${amount.toFixed(2)}
              </h2>
            </>
          )}
        </div>
      )}
      </div>
      <Footer />
    </div>
  )
}

export default App
