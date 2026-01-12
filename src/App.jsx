import { Route, Routes } from "react-router-dom";
import Nav from "./nav";
import Home from "./Home";
import Shop from "./Shop";
import Checkout from "./Checkout";
import { useEffect, useState } from "react";
function App() {
  const [productData, setProductData] = useState([]);
  const [userCart, setUserCart] = useState([]);
  useEffect(() => {
    const getData = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProductData(data);
    };
    getData();
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Nav
        productData={productData}
        userCart={userCart}
        setUserCart={setUserCart}
      ></Nav>
      <main className="flex-1 min-h-screen">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                productData={productData}
                userCart={userCart}
                setUserCart={setUserCart}
              ></Home>
            }
          ></Route>
          <Route
            path="/Shop"
            element={
              <Shop
                productData={productData}
                userCart={userCart}
                setUserCart={setUserCart}
              ></Shop>
            }
          ></Route>
          <Route
            path="/Checkout"
            element={
              <Checkout
                productData={productData}
                userCart={userCart}
                setUserCart={setUserCart}
              ></Checkout>
            }
          ></Route>
        </Routes>
      </main>
      <div className="bottom-0  md:p-5 bg-black pb-16">
        <h1 className="text-white">
          Minus' Store has locations all around the globe. 
        </h1>
        <p className="text-white">Here are some locations</p>
      </div>
    </div>
  );
}

export default App;
