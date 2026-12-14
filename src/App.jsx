import { BrowserRouter, Routes, Route } from "react-router-dom"; // From https://www.w3schools.com/react/react_router.asp
import { useState, useEffect } from "react";
import Header from "./views/Header.jsx";
import Home from "./views/Home.jsx";
import Browse from "./views/Browse.jsx";
import SingleProduct from "./views/SingleProduct.jsx";
import ShoppingCart from "./views/ShoppingCart.jsx";
import Footer from "./views/Footer.jsx";

function App() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        const resp = await fetch("https://dummyjson.com/products?limit=100");
        const result = await resp.json();
        setData(result.products);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  return (
    <BrowserRouter basename="/Web3Assignment2">
      <Header />
      <div>{loading && <img src="/loading.gif" alt="Loading" />}</div>
      <body>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse data={data} />} />
          <Route path="/product" element={<SingleProduct />} />
          <Route path="/cart" element={<ShoppingCart />} />
        </Routes>
      </body>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
