import { useState } from "react";

function User() {
  let [user, setUser] = useState({
    name: "Khushi",
    profession: "Software Developer",
    img: "https://images.unsplash.com/photo-1545912452-8aea7e25a3d3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFkeXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=700",
    requestSent: false,
    isFriend: false,
  });
  function sendRequestHandler() {
    setUser((prev) => ({
      ...prev,
      requestSent: true,
    }));
  }

  return (
    <>
      <div className="my-6 rounded-lg border border-neutral-300 px-5 p-3 bg-white w-[500px] mx-auto flex justify-between items-center hover:shadow-lg">
        <div className="flex gap-3 items-center">
          <img
            className="w-15 h-15 object-cover rounded-full"
            src={user.img}
            alt={user.name}
          />
          <div className="">
            <p className="text-lg">{user.name}</p>
            <p className="text-sm text-neutral-700">{user.profession}</p>
          </div>
        </div>

        <p
          onClick={sendRequestHandler}
          className="font-semibold hover:cursor-pointer"
        >
          {user.requestSent ? "Request sent" : "Send request"}
        </p>
      </div>
    </>
  );
}

export default User;
