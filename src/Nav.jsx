import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { faShop } from "@fortawesome/free-solid-svg-icons";

function Nav({ userCart, productData, setUserCart }) {
  const [checkSide, setCheckSide] = useState(false);
  const [searchBy, setSearchBy] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const addItemCart = (product) => {
    setUserCart((prev) => {
      const existingItem = prev.find((item) => item.id == product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id == product.id
            ? { ...item, quantity: item.quantity + 1 }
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
          quantity: 1,
        },
      ];
    });
  };

  const removeItem = (id) => {
    const updatedList = userCart.filter((item) => item.id != id);
    setUserCart(updatedList);
  };

  useEffect(() => {
    if (searchBy.length < 3) {
      setSearchResults([]);
      return;
    }

    const result = productData.filter((product) =>
      product.title.toLowerCase().includes(searchBy.toLowerCase())
    );
    setSearchResults(result);
  }, [searchBy]);

  return (
    <div className="top-0 sticky  p-2 flex items-center pl-1 pr-1 md:justify-evenly z-50 bg-white sm:gap-2 border border-b-black">
      <h1 className="text-2xl font-bold  w-20 md:w-fit ">Minus' Store</h1>
      <Link to="/" className="hidden md:block">
        Home
      </Link>
      <Link to="/Shop" className="hidden md:block">
        Shop
      </Link>

      <div className=" w-full max-w-md relative">
        <button>
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="absolute z-10 right-2 top-0 translate-y-1/2"
          ></FontAwesomeIcon>
        </button>
        <input
          type="text"
          className={`p-1  border border-black  ${
            searchResults.length > 0
              ? "rounded-tr-2xl rounded-tl-2xl border-b-0"
              : "rounded-2xl"
          } w-full max-w-md pl-3 pr-3 focus:outline-none`}
          onChange={(e) => {
            setSearchBy(e.target.value);
          }}
        ></input>
        {searchResults.length > 0 && (
          <div className="absolute bg-white border border-black border-r-1 border-t-0 min-w-full rounded-bl-xl rounded-br-xl z-20">
            {searchResults.length > 0
              ? searchResults.slice(0, 3).map((item) => (
                  <div className="flex p-1 items-center gap-2">
                    <img
                      src={item.image}
                      className="object-contain h-10 flex-1"
                    ></img>
                    <h1 className="flex-[3]">{item.title}</h1>
                    <p className="flex-1">${item.price}</p>
                    <div className="flex-1">
                      <button
                        className="bg-yellow-300 rounded-md min-w-full active:scale-90"
                        onClick={() => addItemCart(item)}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ))
              : null}
          </div>
        )}
      </div>
      <button onClick={() => setCheckSide(true)}>
        <FontAwesomeIcon
          icon={faCartShopping}
          className="text-lg "
        ></FontAwesomeIcon>
      </button>
      <div
        className={`fixed right-0  top-0 max-h-screen md:w-1/4 w-full grid p-3 gap-3 grid-rows-[auto_1fr_auto] pb-8 text-center transform transition-transform duration-200 ease-in-out bg-white z-20 rounded-bl-xl ${
          checkSide ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center">
          <button onClick={() => setCheckSide(false)}>X</button>
          <h1 className="text-2xl">Checkout</h1>
        </div>
        <div className="border border-gray-300 rounded-xl overflow-scroll">
          {userCart.length > 0 ? (
            userCart.map((item) => (
              <div className="flex gap-5 items-center p-2 ">
                <img
                  src={item.image}
                  className="max-h-10 flex-1 hidden md:block"
                ></img>
                <h1 className="flex-[4] text-sm">{item.title}</h1>
                <h1>{item.quantity}</h1>
                <button
                  className="flex-1 bg-red-500 p-1 rounded-md"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))
          ) : (
            <h1>Nothing in Cart</h1>
          )}
        </div>
        <div>
          <button className="bg-blue-800 p-3 rounded-xl text-white px-6">
            Continue
          </button>
        </div>
      </div>
      <div className="md:hidden fixed inset-x-0 bottom-0 p-3 pb-6 bg-white flex items-center justify-evenly z-50 ">
        <div className="flex flex-col justify-center items-center border border-black rounded-full p-4 absolute left-1/4 -top-7 bg-white ">
          <Link to="/">
            <FontAwesomeIcon icon={faHouse}></FontAwesomeIcon>
            Home
          </Link>
        </div>
        <div className="flex flex-col justify-center items-center border border-black rounded-full p-4 absolute right-1/4 -top-7 bg-white">
          <Link to="/Shop">
            <FontAwesomeIcon icon={faShop}></FontAwesomeIcon>
            Shop
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Nav;
