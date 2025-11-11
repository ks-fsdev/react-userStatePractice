import { useState } from "react";

function Counter() {
  let [counter, setCounter] = useState(0);
  function incrementHandler() {
    console.log("i was clicked");
    setCounter((prev) => prev + 1);
    console.log(counter);
  }

  function decrementHandler() {
    setCounter((prev) => prev - 1);
  }
  return (
    <>
      <div className="w-[400px] mx-auto mt-25">
        <h1 className="font-semibold text-2xl">
          This is a simple counter App!
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat omnis
          quos ad veritatis dicta velit earum reprehenderit? Facere, ullam
          culpa?
        </p>
        <h1 className="text-2xl font-bold my-4">{counter}</h1>
        <div className="mt-5 flex gap-3">
          <button
            onClick={incrementHandler}
            className="px-4 py-2 bg-orange-600 text-white "
          >
            Increment
          </button>
          <button
            onClick={decrementHandler}
            className="px-4 py-2 bg-orange-600 text-white "
          >
            Decrement
          </button>
        </div>
      </div>
    </>
  );
}

export default Counter;
