

import { toast } from "react-toastify";
import downloadIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";


function InstallAppCard({installApp,setInstalledList}) {
    const {image,title,downloads,ratingAvg,size,id} = installApp;



    const handleUninstall = ()=>{
        const existingInstallList = JSON.parse(localStorage.getItem("installedApp"));
        let updatedInstallList = existingInstallList.filter(installAppId=> installAppId !== id);
        localStorage.setItem("installedApp",JSON.stringify(updatedInstallList));
        setInstalledList(updatedInstallList)
        toast("Uninstalled!")
    }
  return (
    <div className="flex justify-between items-center   p-3 rounded-2xl shadow-lg">
      <div className="flex gap-5">
        <img
          src={image}
          alt="app image"
          className="max-h-[80px] max-w-[80px] object-cover rounded-2xl"
        />
        <div>
          <h2 className="text-[#001931] font-medium text-xl">
            {title}
          </h2>
          <div className="flex gap-4 md:gap-10 items-center mt-2">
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
        <button onClick={handleUninstall} className="btn bg-[#00d390] text-white font-bold ">
          Uninstall
        </button>
      </div>
    </div>
  );
}

export default InstallAppCard;
