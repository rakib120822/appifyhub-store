import React from "react";
import useFetchData from "../../hooks/useFetchData";

function Products() {
  const { products } = useFetchData();
  console.log(products);
  return (
    <div className="max-w-[1200px]">
      <div>
        <h2>Our All Applications</h2>
        <p>
          Explore All Apps on the Market Developed by us. We code for Milions
        </p>
      </div>
      <div>
        <span>(123) Apps Found</span>
        <label className="floating-label">
          <span>Apps</span>
          <input
            type="text"
            placeholder="search Apps"
            className="input input-md"
          />
        </label>
      </div>
    </div>
  );
}

export default Products;
