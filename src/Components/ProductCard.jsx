import { useNavigate } from "react-router";
import downloadImg from "../assets/icon-downloads.png";
import ratingImg from "../assets/icon-ratings.png";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { image, title, ratingAvg, downloads,id } = product;
  return (
    <div onClick={()=> navigate(`/appdetails/${id}`)} className=" flex flex-col text-center  p-3 rounded-xl shadow-md hover:scale-105 transition ease-in-out duration-300">
      <div className="flex-1">
        <img
          src={image}
          alt="app logo"
          className="rounded-2xl h-full w-full object-cover"
        />
      </div>
      <div>
        <h2 className="text-xl text-[#001931] my-4 font-medium">{title}</h2>
        <div className="flex justify-between items-center">
          <div className="flex gap-2 items-center p-1.5 bg-[#f1f5e8] rounded-sm">
            <img src={downloadImg} alt="downloadIcon" className="w-[16px] " />{" "}
            <span className="text-[#00d390] font-medium">{downloads}M</span>
          </div>
          <div className="flex gap-2 items-center px-2 py-1.5  bg-[#fff0e1] rounded-sm">
            <img src={ratingImg} alt="ratingIcon" className="w-[16px] " />{" "}
            <span className="text-[#ff8811] font-medium">{ratingAvg}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
