import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import React, { useState, useEffect } from "react";
import { _Auth } from "../../../../Backend/BackendBass";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  // 👁 password toggle states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  //* Navigate

  let bhootni = useNavigate()

  // 👇 This will run every time the state updates
  // So you can see the live data while typing
  useEffect(() => {
    console.log("Current State:", data);
  }, [data]);

  // Common input style for all inputs
  const inputStyle =
    "w-full mt-1 p-2 rounded-md bg-transparent border border-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500";

  function handlingData(e) {
    const { name, value } = e.target;

    setData({
      ...data,
      [name]: value,
    });

    // ❌ This will show previous state because React updates state asynchronously
    // console.log(data);
  }

  async function handleSubmit(e) {
    e.preventDefault(); // prevent page refresh
    try{
        if(data.password === data.confirm_password){

          // creating the user in firebase
          const userCredential = await createUserWithEmailAndPassword(
            _Auth,
            data.email,
            data.password
          );

          console.log(userCredential);

          let emailVeri = await sendEmailVerification(userCredential.user)
          console.log(emailVeri)

          

          toast.success("emailverification sent")

          bhootni('/login')

          updateProfile(userCredential.user,{
            displayName:data.name,
            photoURL : "https://cdn.pixabay.com/photo/2023/05/02/10/35/avatar-7964945_1280.png"
          })

        // }else{
        //   console.log("password mismatch")
        // }
        }else{
  console.log("password mismatch")
  toast.error("Password mismatch")

  setData({
    ...data,
    password: "",
    confirm_password: ""
  })
}
    }catch(err){
          console.log(err)
          toast.error(err.message.slice(16,))
          bhootni("/Login")
    }

    console.log("Form Submitted:", data);

    // creating the user in firebase
    // const userCredential = createUserWithEmailAndPassword(
    //   _Auth,
    //   data.email,
    //   data.password
    // );

    // console.log(userCredential);
  }

  return (
   <div className="min-h-screen flex flex-col items-center justify-start pt-8
  bg-black">
      
      <h1 className="text-3xl font-bold text-blue-400 mb-4">
        Register
      </h1>

     
      <div className="bg-gray-900 border border-blue-500 shadow-xl rounded-xl p-6 w-80 text-white -mt-2">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-sm">Username :</label>
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={handlingData}
              placeholder="username"
              className={inputStyle}
            />
          </div>

          <div>
            <label className="text-sm">Useremail :</label>
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handlingData}
              placeholder="useremail"
              className={inputStyle}
            />
          </div>

          <div>
            <label className="text-sm">Userpassword :</label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={data.password}
                onChange={handlingData}
                placeholder="userpassword"
                className={inputStyle}
              />

              <span
                className="absolute right-3 top-3 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <div>
            <label className="text-sm">Confirm password :</label>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirm_password"
                value={data.confirm_password}
                onChange={handlingData}
                placeholder="confirmpassword"
                className={inputStyle}
              />

              <span
                className="absolute right-3 top-3 cursor-pointer"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-3 py-2 rounded-md
            bg-gradient-to-r from-purple-500 to-pink-500
            hover:from-purple-600 hover:to-pink-600
            font-semibold">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;