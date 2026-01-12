import { Link } from "react-router-dom";
import techDog from "/public/dog.png";
import { useState } from "react";

function Home({ userCart, productData, setUserCart }) {
  const [addCartButton, setAddCartButton] = useState(0);
  const [numberAdd, setNumberAdd] = useState(0);

  const addToCart = (product) => {
    setUserCart((prev) => {
      if (parseInt(numberAdd) <= 0) return prev;
      const existingItem = prev.find((item) => item.id == product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id == product.id
            ? { ...item, quantity: item.quantity + parseInt(numberAdd) }
            : item
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: parseInt(numberAdd),
        },
      ];
    });
    setAddCartButton(0);
    setNumberAdd(0);
  };

  const handleDifferentButton = (id) => {
    setAddCartButton(id);
    setNumberAdd(0);
  };

  return (
    <div className="">
      <div className="bg-blue-800 min-h-[25rem] p-5 flex justify-evenly md:gap-5 sm:justify-center ">
        <div className=" grid grid-rows-[auto_1fr_auto] flex-[1] p-4 gap-4 ">
          <h1 className="text-5xl font-bold text-white">Welcome</h1>
          <h1 className="mb-1 text-xl text-white  ">
            Get some of the best electronics that you can find for your everyday
            use. Here you can find the best deals and prices in the internet. We
            have the newest products provided by Apple and Samsung.
          </h1>
          <Link
            to="/Shop"
            className="bg-yellow-300 p-2 rounded-xl md:w-1/4 justify-self-end flex justify-center w-full"
          >
            Shop Now
          </Link>
        </div>
        <div className=" md:flex-1">
          <img src={techDog} className="hidden md:block"></img>
        </div>
      </div>
      <div className="md:p-10 p-5 flex md:flex-row  bg-gray-200 flex-col">
        <div className="flex-1 pt-5">
          <h1 className="text-4xl font-bold">
            New <br />
            Products
          </h1>
        </div>
        <div className="flex-[5]  p-5 grid grid-cols-2 md:grid-cols-5 gap-5">
          {productData.slice(0, 5).map((item) => (
            <div
              id={item.id}
              className=" p-4 flex flex-col justify-between items-center bg-white rounded-2xl "
            >
              <h1 className="flex-1">{item.title}</h1>
              <img
                src={item.image}
                className="mb-5 w-32 h-32 object-contain mt-3"
              ></img>
              <p className=" flex justify-center mb-1">${item.price}</p>
              <p className="p-2 mb-3">
                ★{item.rating.rate} ({item.rating.count})
              </p>
              <div className="w-full flex justify-end items-center gap-1 ">
                <div>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    defaultValue="0"
                    value={numberAdd}
                    className={`p-2 rounded-2xl focus:outline-none w-16 ${
                      addCartButton == item.id ? "block" : "hidden"
                    }`}
                    onChange={(e) => setNumberAdd(e.target.value)}
                  ></input>
                </div>

                <button
                  className={
                    addCartButton == item.id
                      ? "bg-yellow-300 rounded-2xl p-2 justify-end w-1/2"
                      : "bg-yellow-300 rounded-2xl p-2 w-full"
                  }
                  onClick={() =>
                    addCartButton == item.id
                      ? addToCart(item)
                      : handleDifferentButton(item.id)
                  }
                >
                  {addCartButton == item.id ? "Add" : "Buy Now"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <h1 className="px-10 pt-5 text-3xl font-bold ">
        Hear From Our Customers
      </h1>
      <div className=" p-10 grid grid-rows-2 gap-4 md:gap-8 md:grid-cols-3 grid-cols-2">
        <div className="p-4  rounded-2xl grid grid-row-[1fr,auto] shadow-2xl">
          <h1 className="font-bold">Kitty</h1>
          <p className="font-light">
            They have the best prices and their customer service is top notch
          </p>
        </div>
        <div className="p-4 shadow-2xl rounded-2xl grid grid-row-[1fr,auto]">
          <h1 className="font-bold">John</h1>
          <p>
            You know you will get the best quality possible when you search the
            store
          </p>
        </div>
        <div className="p-4 shadow-2xl rounded-2xl grid grid-row-[1fr,auto]">
          <h1 className="font-bold">Jake</h1>
          <p>
            All of their workers are super nice and try their best to make your
            day
          </p>
        </div>
        <div className="p-4 shadow-2xl rounded-2xl grid grid-row-[1fr,auto]">
          <h1 className="font-bold">Mark</h1>
          <p>Their return policy is one of the best in the buisness</p>
        </div>
        <div className="p-4 shadow-2xl rounded-2xl grid grid-row-[1fr,auto]">
          <h1 className="font-bold">Kim</h1>
          <p>They always have the newest products on the market</p>
        </div>
        <div className="p-4 shadow-2xl rounded-2xl grid grid-row-[1fr,auto]">
          <h1 className="font-bold">Mo</h1>
          <p>
            By far one of the best stores out there. Whenever I need a new
            device, I will always look here for the best price
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
