import { useState, useEffect } from "react";

const Browse = ({ data }) => {
  const [name, setName] = useState("");
  const [filteredCategory, setFilteredCategory] = useState([]);
  const [filteredRating, setFilteredRating] = useState([]);
  const [maxPrice, setMaxPrice] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [useMax, setUseMax] = useState(false);
  const [useMin, setUseMin] = useState(false);
  const [sort, setSort] = useState("title-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const productResult = 9;

  /* NAME - clearing */

  const clear = () => {
    setName("");
  };

  /* CATEGORY */

  // removed duplicate categories, show in filter
  const categories = data
    .map((product) => product.category)
    .filter((category, index, array) => array.indexOf(category) === index);

  // setting filtered category
  const handleFilteredCategory = (category) => {
    setFilteredCategory((prevCategory) => {
      if (prevCategory.includes(category)) {
        prevCategory.filter((item) => item !== category); // keeping categories that are not selected
      } else {
        // https://www.w3schools.com/react/react_es6_spread.asp
        // Spread operator (...) copies array into another array.
        return [...prevCategory, category]; // copy of prevCatergory + category
      }
    });
  };

  /* RATING - setting filtered rating */

  const handleFilteredRating = (rating) => {
    setFilteredRating((prevRating) => {
      if (prevRating.includes(rating)) {
        prevRating.filter((item) => item !== rating);
      } else {
        return [...prevRating, rating];
      }
    });
  };

  /* ACTUAL FILTERING */

  const filteredProduct = data.filter((product) => {
    // NAME FILTER
    const matchedName = product.title // True if title is "name"
      .toLowerCase()
      .includes(name.toLowerCase());

    // CATEGORY FILTER
    const matchedCategory =
      filteredCategory.length === 0 || // True if none selected
      filteredCategory.includes(product.category); // True if prdt's category same

    // RATING FILTER
    const matchedRating =
      filteredRating.length === 0 || // True if none selected
      filteredRating.some((rating) => product.rating >= rating); // True if prdt's rating same

    // PRICE FILTER
    const matchedMax =
      !useMax || maxPrice === "" || product.price <= Number(maxPrice); // True if user even uses it or no $ given or prdt is less than max

    const matchedMin =
      !useMin || minPrice === "" || product.price >= Number(minPrice); // True if user even uses it or no $ given or prdt is less than min

    return (
      // only prdts where everything is True is in filteredProduct
      matchedName &&
      matchedCategory &&
      matchedRating &&
      matchedMax &&
      matchedMin
    );
  });

  /* CLEARING ALL FILTERS */
  const clearAllFilters = () => {
    setName("");
    setFilteredCategory([]);
    setFilteredRating([]);
    setMaxPrice("");
    setMinPrice("");
    setUseMax(false);
    setUseMin(false);
    setSort("title");
    setCurrentPage(1);
  };

  /* SORTING */

  const sortedProduct = [...filteredProduct];

  if (sort === "title") {
    sortedProduct.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === "category") {
    sortedProduct.sort((a, b) => a.category.localeCompare(b.category));
  } else if (sort === "price") {
    sortedProduct.sort((a, b) => a.price - b.price);
  }

  /* PAGINATION */

  const totalPage = Math.ceil(sortedProduct.length / productResult); // round up
  const lastProduct = currentPage * productResult;
  const firstProduct = lastProduct - productResult;
  const currentProduct = sortedProduct.slice(
    // new array with first but no last
    firstProduct,
    lastProduct
  );

  const nextPage = () => {
    if (currentPage < totalPage) {
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prevPage) => prevPage - 1);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-4">
        {/* FILTER */}

        <div className="card bg-base-300 p-4 h-fit">
          <span className="font-bold">Filter</span>

          {/* NAME */}

          <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="checkbox" name="my-accordion-2" defaultChecked />
            <div className="collapse-title font-semibold">Name</div>
            <div className="collapse-content text-sm">
              <div className="flex gap-2">
                <button className="btn" onClick={clear}>
                  X
                </button>
                <input
                  type="text"
                  className="input w-full"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                  }}
                />
              </div>
            </div>
          </div>

          {/* CATEGORY */}

          <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="checkbox" name="my-accordion-2" defaultChecked />
            <div className="collapse-title font-semibold">Category</div>
            <div className="collapse-content text-sm">
              <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-64 border p-4">
                {categories.map((category) => (
                  <label className="label" key={category}>
                    <input
                      type="checkbox"
                      className="checkbox"
                      checked={filteredCategory.includes(category)}
                      onChange={() => handleFilteredCategory(category)}
                    />
                    {category}
                  </label>
                ))}
              </fieldset>
            </div>
          </div>

          {/* RATING */}

          <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="checkbox" name="my-accordion-2" defaultChecked />
            <div className="collapse-title font-semibold">Rating</div>
            <div className="collapse-content text-sm">
              {[1, 2, 3, 4, 5].map((num) => (
                <label key={num} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    className="checkbox"
                    checked={filteredRating.includes(num)}
                    onChange={() => handleFilteredRating(num)}
                  />
                  <span>{"★".repeat(num)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* PRICE */}

          <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="checkbox" name="my-accordion-2" defaultChecked />
            <div className="collapse-title font-semibold">Price</div>
            <div className="collapse-content text-sm">
              {/* Min */}

              <fieldset className="border rounded-box p-4 ">
                <label className="label">
                  <input
                    type="checkbox"
                    className="checkbox"
                    checked={useMin}
                    onChange={(e) => setUseMin(e.target.checked)}
                  />
                  Min $
                  <input
                    type="number"
                    className="input w-full"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                </label>

                {/* MAX */}

                <label className="label">
                  <input
                    type="checkbox"
                    className="checkbox"
                    checked={useMax}
                    onChange={(e) => setUseMax(e.target.checked)}
                  />
                  Max $
                  <input
                    type="text"
                    className="input w-full"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </label>
              </fieldset>
            </div>
          </div>
        </div>

        <div className="card bg-base-300 p-4 gap-4">
          {/* SORT */}

          <div className="flex items-center gap-4">
            <span className="font-bold">Sort</span>
            <select
              className="select select-bordered"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="title">Product Name (A-Z)</option>
              <option value="category">Category</option>
              <option value="price">Price</option>
            </select>
          </div>

          {/* RESULTS + CLEAR ALL */}

          <div className="flex items-center justify-between">
            <span className="font-bold">Results</span>
            <button className="btn btn-ghost btn-sm" onClick={clearAllFilters}>
              X Clear all filters
            </button>
          </div>

          {/* PRODUCTS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="card bg-base-100 shadow-sm">
              <figure>
                <img
                  src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                  alt="Shoes"
                  className="w-full h-48 object-cmin"
                />
              </figure>

              <div className="card-body">
                <h2 className="card-title">Card Title</h2>

                <p>Price</p>

                <div className="card-actions justify-end">
                  <button className="btn btn-primary">Add to cart</button>
                </div>
              </div>
            </div>
          </div>

          {/* PAGINATION */}
          <div className="flex justify-center mt-4">
            <div className="join">
              <button className="join-item btn">«</button>
              <button className="join-item btn">1</button>
              <button className="join-item btn">2</button>
              <button className="join-item btn">3</button>
              <button className="join-item btn">4</button>
              <button className="join-item btn">»</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Browse;
