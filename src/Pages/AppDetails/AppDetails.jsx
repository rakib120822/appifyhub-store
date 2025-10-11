import downloadImg from "../../assets/icon-downloads.png";
import ratingImg from "../../assets/icon-ratings.png";
import reviewImg from "../../assets/icon-review.png";
import { useParams } from "react-router";
import useFetchData from "../../hooks/useProductData";
import {
  Bar,
  BarChart,
  CartesianGrid,

  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {  useState } from "react";
import { toast } from "react-toastify";




function AppDetails() {
  
  const params = useParams();
   const { id } = params;
  const { products, loading, error } = useFetchData();
   const existingInstallList = JSON.parse(localStorage.getItem("installedApp")) || [];
   const isInstall = existingInstallList.includes(Number(id));
  const [isDisable,setIsDisable] = useState(isInstall);
 
  if (loading)
    return <h1 className="text-center text-3xl font-bold mt-10">Loading...</h1>;
  if (error) return error;

  const app = products.find((product) => product.id === parseInt(id));

  if (!app)
    return (
      <h1 className="text-center text-3xl font-bold mt-10 text-gray-500">
        App not found
      </h1>
    );
  const {
    image,
    title,
    companyName,
    size,
    reviews,
    ratingAvg,
    downloads,
    ratings,
    description,
  } = app;
  const revRatings = [...ratings].reverse();
 
  
  const handleInstall =(id)=> {
    let updatedInstallList = [];
    if(existingInstallList.length !==0){
      updatedInstallList = [...existingInstallList,id];
    }else{
      updatedInstallList.push(id);
    }
    updatedInstallList = JSON.stringify(updatedInstallList)
    localStorage.setItem("installedApp",updatedInstallList);
    setIsDisable(true);
    toast("Installed!");
  }


  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-10 p-5 my-auto">
        <div className="flex-1">
          <img src={image} alt="app image" className="rounded-xl" />
        </div>

        <div className="flex-1">
          <div className="border-b border-[#001931]/20 p-3">
            <h2 className="text-4xl font-bold text-[#001931] text-center md:text-left">
              {title}
            </h2>
            <p className="text-xl font-bold text-center md:text-left">
              Developded by{" "}
              <span className="text-[#9f62f2]">{companyName}</span>
            </p>
          </div>
          <div className="flex gap-10 my-5 justify-between md:justify-start">
            <div>
              <img src={downloadImg} alt="download image" />
              <p className="text-[#001931]/80">Download</p>
              <p className="text-[#001931] font-extrabold text-[40px]">
                {downloads}M
              </p>
            </div>
            <div>
              <img src={ratingImg} alt="download image" />
              <p className="text-[#001931]/80">Average Ratings</p>
              <p className="text-[#001931] font-extrabold text-[40px]">
                {ratingAvg}
              </p>
            </div>
            <div>
              <img src={reviewImg} alt="download image" />
              <p className="text-[#001931]/80">Total Reviews</p>
              <p className="text-[#001931] font-extrabold text-[40px]">
                {reviews}K
              </p>
            </div>
          </div>
          <div className="text-center">
            <button onClick={()=> handleInstall(app.id)} className={`btn bg-[#00d390] text-white font-bold ${isDisable?" btn-disabled":""}`}>
              {isDisable? "Installed ": `Install Now (${size} MB)`}
            </button>
          </div>
        </div>
      </div>

      <div className="h-[400px] w-full border-b border-[#001931]/20 py-5 mb-5">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={revRatings}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            layout="vertical"
            
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="count" type="number" />
            <YAxis type="category" dataKey="name" />
            <Tooltip />
            <Bar
              dataKey="count"
              fill="#ff8811"
              activeBar={<Rectangle fill="#ff69b4"  />}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="my-5">
        <h2 className="text-[#001931] text-2xl font-semibold mb-4">Description</h2>
          <p className="text-xl text-[#627382] mb-5">{description}</p>
          <p className="text-xl text-[#627382] mb-5">{description}</p>
          <p className="text-xl text-[#627382] mb-5">{description}</p>
      </div>
    </div>
  );
}

export default AppDetails;
