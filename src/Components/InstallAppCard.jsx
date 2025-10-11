
import downloadIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";

function InstallAppCard({installApp}) {
    const {image,title,downloads,ratingAvg,size,} = installApp;
  return (
    <div className="flex justify-between items-center   p-3 rounded-2xl shadow-lg">
      <div className="flex gap-5">
        <img
          src={image}
          alt="app image"
          className="max-h-[80px] object-cover rounded-2xl"
        />
        <div>
          <h2 className="text-[#001931] font-medium text-xl">
            {title}
          </h2>
          <div className="flex gap-10 items-center mt-2">
            <p className="flex gap-1 text-[#00d390] font-medium">
              <img src={downloadIcon} alt="" className="w-[20px]" /> {downloads}M
            </p>
            <p className="flex gap-1 text-[#ff8811] font-medium">
              <img src={ratingIcon} alt="" className="w-[20px]" /> {ratingAvg}
            </p>
            <p className="text-[#627382] font-medium">{size} MB</p>
          </div>
        </div>
      </div>
      <div>
        <button className="btn bg-[#00d390] text-white font-bold ">
          Uninstall
        </button>
      </div>
    </div>
  );
}

export default InstallAppCard;
