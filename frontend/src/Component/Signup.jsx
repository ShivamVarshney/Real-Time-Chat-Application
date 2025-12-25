import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
function Signup() {
  const navigate=useNavigate();
  const [user, setUser] = useState({
    fullName: "",
    userName: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });
  const onSubmitHandler = async (e) => {
   // console.log(user)
    e.preventDefault();
    try {
      const res = await axios.post(
        `/api/v1/user/register`,
        user,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
        
      );
     if (res.data.success) {
    toast.success("Account created successfully");
    navigate("/login");
  }
      //console.log(res);
    } catch (error) {
      console.log(error);
      toast.error('failed to login')
    }
    setUser({
      fullName: "",
      userName: "",
      password: "",
      confirmPassword: "",
      gender: "",
    });
  };
  const handleCheckbox = (gender) => {
    setUser({ ...user, gender });
  };
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div
        className="w-full max-w-md p-6 bg-gray-400 rounded-xl 
        bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 
        border border-gray-200 shadow-lg"
      >
        <h1 className="text-3xl font-bold text-center mb-6">Signup</h1>

        <form className="space-y-4" onSubmit={onSubmitHandler}>
          {/* Full Name */}
          <div>
            <label className="label">
              <span className="label-text">Full Name</span>
            </label>
            <input
              value={user.fullName}
              type="text"
              placeholder="Fullname"
              className="input input-bordered w-full bg-white"
              onChange={(e) => setUser({ ...user, fullName: e.target.value })}
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text">UserName</span>
            </label>
            <input
              value={user.userName}
              type="text"
              placeholder="username"
              className="input input-bordered w-full bg-white"
              onChange={(e) => setUser({ ...user, userName: e.target.value })}
            />
          </div>

          {/* Password */}
          <div>
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              value={user.password}
              type="password"
              placeholder="password"
              className="input input-bordered w-full bg-white"
              onChange={(e) => setUser({ ...user, password: e.target.value })}
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text">Confirm Password</span>
            </label>
            <input
              value={user.confirmPassword}
              type="password"
              placeholder="Confirm Password"
              className="input input-bordered w-full bg-white"
              onChange={(e) =>
                setUser({ ...user, confirmPassword: e.target.value })
              }
            />
          </div>
          {/* male aur female */}
          <div className="flex items-center my-4 ">
            <div className="flex items-center px-4">
              <p>Male</p>
              <input
                type="checkbox"
                defaultChecked
                
                className="checkbox mx-2 cursor-pointer"
                checked={user.gender === "male"}
                onChange={() => handleCheckbox("male")}
              />
            </div>
            <div className="flex items-center px-4">
              <p>Female</p>
              <input
                type="checkbox"
                defaultChecked
                className="checkbox mx-2 cursor-pointer"
                checked={user.gender === "female"}
                onChange={() => handleCheckbox("female")}
              />
            </div>
          </div>

          <div className="text-center mt-4  px-2 py-2">
            <Link
              to="/login"
              className="text-sm text-blue-600 font-medium hover:underline text-center"
            >
              Already have an account?<span>Signin</span>
            </Link>
          </div>
          <div className="text-center mt-4  px-2 py-2 bg-slate-700 hover:bg-amber-800">
            <button className="btn btn-primary btn-block btn-sm cursor-pointer" type="submit">
              Signup
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
