import React, { useEffect, useState } from "react";
import useFetchData from "../../hooks/useProductData";
import ProductCard from "../../Components/ProductCard";
import { useNavigate } from "react-router";

import Loader from "../../Loader/Loader";

function Products() {
  const navigate = useNavigate();
  const [searchApp, setSearchApp] = useState("");
  const { products, loading } = useFetchData();
  const search = searchApp.trim().toLocaleLowerCase();
  const allProducts = search
    ? products.filter((product) =>
        product.title.toLocaleLowerCase().includes(search)
      )
    : products;
  useEffect(() => {
    if (!loading && search && allProducts.length === 0) {
      navigate("/noapps");
    }
  }, [search, allProducts.length, loading, navigate]);
  if(loading){
    return <Loader/>
  }

  return (
    <div className="max-w-[1200px] mx-auto  my-20 p-4 md:p-3 lg:p-2">
      <div className="flex flex-col justify-between items-center mb-7">
        <h2 className="text-[#001931] text-5xl font-bold text-center">
          Our All Applications
        </h2>
        <p className="text-xl text-[#627382] mt-2 text-center">
          Explore All Apps on the Market Developed by us. We code for Milions
        </p>
      </div>
      <div className=" flex justify-between items-center mb-10">
        <span>({allProducts.length}) Apps Found</span>
        <label className="floating-label">
          <span>Apps</span>
          <input
            value={searchApp}
            onChange={(e) => setSearchApp(e.target.value)}
            type="text"
            placeholder="search Apps"
            className="input input-md"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {allProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;
