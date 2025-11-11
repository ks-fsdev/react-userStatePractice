import { useState } from "react";

function Loader() {
  let [loadingStatus, setLoadingStatus] = useState(false);
  function loaderHandler() {
    setLoadingStatus((prev) => !prev);
  }
  return (
    <>
      <div className="w-[400px] mx-auto mt-50">
        <h1 className="font-semibold text-2xl">
          This is a simple Button Loader App!
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat omnis
          quos ad veritatis dicta velit earum reprehenderit? Facere, ullam
          culpa?
        </p>

        <div className="flex gap-2 items-center">
          <button
            onClick={loaderHandler}
            className=" mt-5 font-semibold py-2 px-7 bg-orange-600 outline-0 text-white items-center"
          >
            <div>Load Data</div>
          </button>
          {loadingStatus ? <div className="loader mt-5"></div> : ""}
        </div>
      </div>
    </>
  );
}

export default Loader;
