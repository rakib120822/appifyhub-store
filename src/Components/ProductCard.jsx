import React from 'react'
import cardImg from "../assets/demo-app.webp";
import downloadImg from "../assets/icon-downloads.png";
import ratingImg from "../assets/icon-ratings.png";



function ProductCard() {
    
  return (
    <div className=" flex flex-col text-center  p-4 rounded-xl shadow-md hover:scale-105 transition ease-in-out duration-300">
            <img src={cardImg} alt="app logo" className="rounded-2xl" />
            <div>
              <h2 className="text-xl text-[#001931] my-4 font-medium">
                Forest:Focus For Productivity
              </h2>
              <div className="flex justify-between items-center">
                <div className="flex gap-2 items-center p-1.5 bg-[#f1f5e8] rounded-sm">
                  <img
                    src={downloadImg}
                    alt="downloadIcon"
                    className="w-[16px] "
                  />{" "}
                  <span className="text-[#00d390] font-medium">9M</span>
                </div>
                <div className="flex gap-2 items-center px-2 py-1.5  bg-[#fff0e1] rounded-sm">
                  <img src={ratingImg} alt="ratingIcon" className="w-[16px] " />{" "}
                  <span className="text-[#ff8811] font-medium">5</span>
                </div>
              </div>
            </div>
          </div>
  )
}


export default ProductCard
