import React, { useEffect, useState } from "react";
// ... other imports

function Products() {
  const navigate = useNavigate();
  const [searchLoader, setSearchLoader] = useState(false);
  const [searchApp, setSearchApp] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(""); // ⬅️ NEW DEBOUNCED STATE
  const { products, loading } = useFetchData();
  
  // Use the debounced state for the actual filtering logic
  const search = debouncedSearch.trim().toLocaleLowerCase();

  // 1. Filtering Logic (Uses debounced search)
  // This calculation happens on every render, but the 'search' value only changes after the debounce delay
  const allProducts = search
    ? products.filter((product) =>
        product.title.toLocaleLowerCase().includes(search)
      )
    : products;

  // 2. Debouncing and Loader Management
  useEffect(() => {
    // Show the loader immediately when the input state changes
    if (searchApp.length > 0) {
        setSearchLoader(true);
    }
    
    // Set a timeout to delay updating the debounced value (e.g., 300ms)
    const handler = setTimeout(() => {
      const trimmedSearch = searchApp.trim().toLocaleLowerCase();
      setDebouncedSearch(trimmedSearch); // ⬅️ Updates the filtering state
      
      // Hide the loader *after* the filtering term has settled
      setSearchLoader(false);
    }, 300); // 300ms delay

    // Cleanup: If the user types again, clear the old timer
    return () => {
      clearTimeout(handler);
    };
  }, [searchApp]); // Dependency: Runs whenever the user types

  // 3. Navigation Logic (Uses the final filtered result)
  useEffect(() => {
    // Note: We use the debounced 'search' here.
    if (!loading && search && allProducts.length === 0) {
      navigate("/noapps");
    }
  }, [search, allProducts.length, loading, navigate]);
  
  // 4. Initial Loading Check
  if (loading) {
    return <Loader />;
  }

  return (
    // ... JSX structure ...
    <div className="max-w-[1200px] mx-auto my-20 p-4 md:p-3 lg:p-2">
      {/* ... header content ... */}

      <div className=" flex justify-between items-center mb-10">
        <span>({allProducts.length}) Apps Found</span>
        <label className="floating-label">
          <span>Apps</span>
          <input
            value={searchApp}
            onChange={(e) => setSearchApp(e.target.value)} // Updates searchApp instantly
            type="text"
            placeholder="search Apps"
            className="input input-md"
          />
        </label>
      </div>
      
      {/* 5. Conditional Rendering for Search Loader */}
      {searchLoader ? (
          // Show loader while the user is typing (before debounce finishes)
          <div className="text-center py-10">
            <Loader />
          </div>
      ) : (
          // Show results after filtering is complete
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
      )}
    </div>
  );
}

export default Products;