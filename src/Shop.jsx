import { useEffect, useState } from "react";

function Shop({ userCart, productData, setUserCart }) {
  const [category, setCategory] = useState({
    electronics: false,
    clothings: false,
    jewelery: false,
  });

  const [sort, setSort] = useState("none");
  const [addCartButton, setAddCartButton] = useState(0);
  const [numberAdd, setNumberAdd] = useState(0);

  const addtoCart = (product) => {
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
    setNumberAdd(0);
    setAddCartButton(0);
  };

  const handleDifferentButton = (id) => {
    setNumberAdd(0);
    setAddCartButton(id);
  };

  const handleCat = (e) => {
    setCategory({ ...category, [e.target.name]: e.target.checked });
  };

  let updateSelection = productData.filter((product) => {
    const activeCat = Object.keys(category).filter((cat) => category[cat]);

    if (activeCat.length === 0) return true;

    if (category.clothings && product.category.includes("clothing")) {
      return true;
    }

    if (category.electronics && product.category === "electronics") {
      return true;
    }

    if (category.jewelery && product.category === "jewelery") {
      return true;
    }

    return false;
  });

  if (sort == "min") {
    updateSelection = [...updateSelection].sort((a, b) => a.price - b.price);
  } else if (sort == "max") {
    updateSelection = [...updateSelection].sort((a, b) => b.price - a.price);
  } else if (sort == "rating") {
    updateSelection = [...updateSelection].sort(
      (a, b) => b.rating.rate - a.rating.rate
    );
  }

  return (
    <div className="min-h-screen flex md:flex-row flex-col">
      <div className="border border-r-gray-300 border-t-0 md:w-1/6 max-w-full flex flex-col p-5 md:px-10 md:pl-5 justify-evenly md:justify-normal items-start">
        <div className=" flex items-center gap-1 md:inline-block ">
          <h1 className="text-3xl pb-2">Filters</h1>
          <label className="flex gap-3 ">
            <input
              type="checkbox"
              name="electronics"
              checked={category.electronics}
              onChange={(e) => handleCat(e)}
            ></input>
            Electronics
          </label>
          <label className="flex gap-3">
            <input
              type="checkbox"
              name="clothings"
              checked={category.clothings}
              onChange={(e) => handleCat(e)}
            ></input>
            Clothings
          </label>
          <label className="flex gap-3">
            <input
              type="checkbox"
              name="jewelery"
              checked={category.jewelery}
              onChange={(e) => handleCat(e)}
            ></input>
            Jewelery
          </label>
        </div>
        <div className=" flex  items-center gap-4 md:inline-block ">
          <h1 className="text-3xl md:pt-5 md:pb-3 ">Sort By</h1>
          <select
            className="p-2 rounded-xl max-w-20"
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="none">None</option>
            <option value="min">Price(min to max)</option>
            <option value="max">Price(max to min)</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>
      <div className=" max-w-full grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5 p-5 auto-rows-min bg-gray-200">
        {updateSelection.map((item) => (
          <div
            key={item.id}
            className=" p-4 flex flex-col justify-between items-center bg-white rounded-2xl "
          >
            <h1 className="flex-1 text-center">{item.title}</h1>
            <img
              src={item.image}
              className="mb-5 w-32 h-32 object-contain mt-3"
            ></img>
            <p className=" flex justify-center mb-1">${item.price}</p>
            <p className="p-2 mb-3 text-center">
              ★{item.rating.rate} ({item.rating.count})
            </p>
            <div className="w-full flex justify-end items-center gap-1 ">
              <div>
                <input
                  type="number"
                  min="0"
                  step="1"
                  defaultValue="0"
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
                    ? addtoCart(item)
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
  );
}

export default Shop;
