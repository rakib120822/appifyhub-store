import React, { useState } from "react";
import InstallAppCard from "../../Components/InstallAppCard";
import useProductData from "../../hooks/useProductData";


function InstallationPage() {
  const [installApps,setInstallApps] = useState(JSON.parse(localStorage.getItem("installedApp")) || []);
  const {products} = useProductData();
  const installedList = (products.filter(product => installApps.includes(product.id)));
  
  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-5 my-20">
      <h1 className="text-[#001931] text-5xl font-bold text-center">Your Installed Apps</h1>
      <p className="text-[#627382] text-xl text-center mb-5">Explore All Trending Apps on the Market developed by us</p>
      <div className="flex justify-between items-center my-5">
        <h2 className="text-[#001931] text-2xl font-semibold">1 Apps Found</h2>
        <div>
          <details className="dropdown">
            <summary className="btn m-1">Sort</summary>
            <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
              <li>
                <a>Sort By Size</a>
              </li>
              <li>
                <a>Sort By Ratings</a>
              </li>
            </ul>
          </details>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        {
          installedList.map(installApp => <InstallAppCard key={installApp.id} installApp={installApp} setInstalledList={setInstallApps}/>)
        }
      </div>
    </div>
  );
}

export default InstallationPage;
