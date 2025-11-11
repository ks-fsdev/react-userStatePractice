import { useState } from "react";

function Alert() {
  let [alertStatus, setAlertStatus] = useState(false);

  function alertHandler() {
    setAlertStatus((prev) => !prev);
  }
  return (
    <>
      {alertStatus ? (
        <div className="px-7 py-3 border-2 border-neutral-200 absolute top-10 right-10 rounded-xl bg-neutral-50">
          This is a react alert
        </div>
      ) : (
        ""
      )}

      <div className="w-[400px] mx-auto mt-50">
        <h1 className="font-semibold text-2xl">
          This is a simple React Alert App!
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat omnis
          quos ad veritatis dicta velit earum reprehenderit? Facere, ullam
          culpa?
        </p>

        <button
          onClick={alertHandler}
          className="mt-5 font-semibold py-2 px-7 bg-orange-600 text-white"
        >
          {alertStatus ? "Hide" : "Show"} alert
        </button>
      </div>
    </>
  );
}

export default Alert;
