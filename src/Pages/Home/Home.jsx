import playStoreImg from "../../assets/googlePlayStore.webp";
import appStoreImg from "../../assets/appStore.jpg";
import heroImg from "../../assets/hero.png";
import ProductCard from "../../Components/ProductCard";
import useFetchData from "../../hooks/useProductData";
import { useNavigate } from "react-router";
import { FadeLoader } from "react-spinners";
import Loader from "../../Loader/Loader";

function Home() {
  const navigate = useNavigate();
  const { products,loading } = useFetchData();

  const apps = products.slice(0, 8);
  if(loading){
    return <Loader/>
  }

  return (
    <div>
      <div className="max-w-[1200px] mx-auto mt-10 px-4 pt-4  md:px-1 md:pt-1">
        <div className="flex flex-col gap-5 justify-center items-center">
          <h1 className="text-7xl  font-bold text-center">
            We Build
            <br />
            <span className="text-[#9F62F2]">Productive</span> App
          </h1>
          <p className="text-[#627382] text-xl text-center">
            At APPIFYHUB, we craft innovative apps designed to make everyday
            life simpler, smarter, and more exciting.
            <br />
            Our goal is to turn your ideas into digital experiences that truly
            make an impact.
          </p>
          <div className="flex gap-5 mb-10">
            <button
              onClick={() =>
                (window.location.href =
                  "https://play.google.com/store/games?hl=en")
              }
              className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl flex gap-2"
            >
              <span>
                <img
                  src={playStoreImg}
                  alt="google play store image"
                  className="w-5 md:w-7 lg:w-9"
                />
              </span>
              Google Play
            </button>
            <button
              onClick={() =>
                (window.location.href = "https://www.apple.com/app-store/")
              }
              className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl flex gap-2"
            >
              <span>
                <img
                  src={appStoreImg}
                  alt="app store image"
                  className="w-5 md:w-7 lg:w-9"
                />
              </span>
              App Store
            </button>
          </div>
        </div>
        <img src={heroImg} alt="hero section image" className="mx-auto" />
      </div>
      <div className="text-white bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] flex flex-col justify-center items-center p-20 mb-15">
        <h2 className="text-5xl font-bold mb-3 text-center">
          Trusted By Millions,Built For You
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 text-center">
            <p>Total Downloads</p>
            <h3 className="text-6xl font-extrabold my-2">29.6M</h3>
            <p>21% More Than Last Month</p>
          </div>
          <div className="p-5 text-center">
            <p>Total Reviews</p>
            <h3 className="text-6xl font-extrabold my-2">906K</h3>
            <p>40% More Than Last Month</p>
          </div>
          <div className="p-5 text-center">
            <p>Action Apps</p>
            <h3 className="text-6xl font-extrabold my-2">132+</h3>
            <p>31 More Will Launch</p>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto flex flex-col justify-between items-center gap-10 my-20">
        <div className="flex flex-col gap-5 justify-between items-center">
          <h2 className="text-5xl font-bold">Trending Apps</h2>
          <p className="text-xl text-[#627382]">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-4 gap-5 p-5">
          {/* card */}
          {apps.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <button onClick={()=> navigate('/apps')} className="bg-[linear-gradient(125.07deg,#632EE3,#9F62F2)] text-white rounded-lg px-6 py-2 font-semibold flex gap-3 mx-auto ">
          Show All
        </button>
      </div>
    </div>
  );
}

export default Home;
