import { useState } from "react";
import { useForm } from "react-hook-form";
import PropTypes from 'prop-types';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { useEffect } from "react";

const UserModal = ({ isUserModalOpen, setIsUserModalOpen }) => {
  const { register, handleSubmit, formState: { errors },reset} = useForm();
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit = (data) => {
    console.log(data);
  };
  useEffect(() => {
    if (isUserModalOpen) {
      reset();
    }
  }, [isUserModalOpen, reset]);


  return (
    <>
      {isUserModalOpen && (
        <div 
          onClick={() => setIsUserModalOpen(false)} 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 flex justify-center items-center"
        >
          <div 
            className="bg-inputlight w-96 p-8 rounded-md shadow-md z-50 fixed right-0 -translate-x-36 top-32"
            onClick={(e) => e.stopPropagation()} 
            
          >
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-4">

              <div className="flex items-center text-gray-800 justify-center size-form-custom py-2 px-4 rounded-md w-full hover:bg-secondary-dark">
                Sign in to your account
              </div>
        
              <div className="flex flex-col">
                <label htmlFor="email" className="size-primary-custom text-gray-700">Email</label>
                <input
                  type="email"
                  id="email"
                  {...register('email', { required: "Email is required" })}
                  className="mt-2 px-4 py-2 text-black border border-gray-300 rounded-md"
                  placeholder="Enter your email"
                />
                {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
              </div>

              <div className="flex flex-col relative">
                <label htmlFor="password" className="text-sm font-medium text-gray-700 flex justify-between items-center">
                  <span className="size-primary-custom">Password</span> 
                  <a href="#" className="text-sm text-blue-500 hover:underline size-primary-custom">Forgot Password?</a>
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  {...register('password', { required: "Password is required" })}
                  className="mt-2 text-black px-4 py-2 border border-gray-300 rounded-md w-full"
                  placeholder="Enter your password"
                />
                <span onClick={togglePasswordVisibility} className="absolute right-4 top-10 cursor-pointer">
                  {showPassword ? <FaEyeSlash  className="text-dark"/> : <FaEye className="text-dark"/>}
                </span>
                {errors.password && <span className="text-red-500 text-xs mt-1">{errors.password.message}</span>}
              </div>

              <button type="submit" className=" hover:opacity-1 group flex items-center justify-center bg-secondary text-white py-2 px-4 rounded-md w-full mt-4 hover:bg-secondary-dark">
                Login <FiArrowRight className="ml-2 group-hover:translate-x-5 transform transition-transform duration-500 ease-out" />
              </button>

              <div className="flex justify-center items-center gap-x-2">
                <span className="h-[0.4px] w-full bg-gray-500"></span>
                <span className="text-gray-500 size-primary-custom whitespace-nowrap">Dont Have account</span>
                <span className="h-[0.4px] w-full bg-gray-500"></span>
              </div>

              <div className="text-center border border-secondary py-2 hover:bg-secondary hover:text-Primary group">
                <a href="#" className="text-sm text-secondary group-hover:text-white">Create Account</a>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

UserModal.propTypes = {
  isUserModalOpen: PropTypes.bool.isRequired,
  setIsUserModalOpen: PropTypes.func.isRequired,
};

export default UserModal;