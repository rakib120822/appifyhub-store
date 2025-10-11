import React, { useEffect, useState } from "react";
import InstallAppCard from "../../Components/InstallAppCard";
import useProductData from "../../hooks/useProductData";
import AppNotAvailable from "./AppNotAvailable";

function InstallationPage() {
  const [installApps, setInstallApps] = useState([]);
  const [installList,setInstalledList] = useState(JSON.parse(localStorage.getItem("installedApp")) || []);
  const { products } = useProductData();

  useEffect(() => {
    setInstallApps(products.filter((product) => installList.includes(product.id)));
  }, [products,installList]);

  const handleSort = (type) => {
    let updateOrder = [];
    if (type === "Low") {

       updateOrder = installApps.sort((a, b) => a.downloads - b.downloads);
      
    } else {
      updateOrder = installApps.sort((a, b) => b.downloads - a.downloads); 
    }

    setInstallApps([...updateOrder]);
  };

  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-5 my-20">
      <h1 className="text-[#001931] text-5xl font-bold text-center">
        Your Installed Apps
      </h1>
      <p className="text-[#627382] text-xl text-center mb-5">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div className="flex justify-between items-center my-5">
        <h2 className="text-[#001931] text-2xl font-semibold">{installApps.length} Apps Found</h2>
        <div>
          <details className="dropdown">
            <summary className="btn m-1">Sort</summary>
            <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
              <li>
                <a onClick={() => handleSort("High")}>Sort By High to Low</a>
              </li>
              <li>
                <a onClick={() => handleSort("Low")}>Sort By Low to Hight</a>
              </li>
            </ul>
          </details>
        </div>
      </div>
      <div className="flex flex-col gap-5">
        {installApps.length === 0 && <AppNotAvailable/>}
        {installApps.map((app,index) => (
          <InstallAppCard key={index} installApp={app} setInstalledList={setInstalledList}/>
        ))}
      </div>
    </div>
  );
}

export default InstallationPage;
