import React from 'react';
import Login from './Login';


const SignUp = () => {
        return (
        <div className=' bg-[url("./src/assets/smart_main_bg.jpg")] bg-cover bg-center h-screen w-screen  flex justify-center items-center'>
            <div className='p-10 bg-transparent backdrop-blur-xl w-[400px] rounded-2xl'>
                <div className=' w-20 h-20 mx-auto '>
                    <img src="/src/assets/car_logo_login.jpg" className='rounded-full ' alt="" />
                </div>
                <h1 className='flex items-center justify-center text-3xl text-black font-bold mb-5 text-center'>Welcome To Our Service</h1>
                <fieldset className='space-y-2'>
                    {/* name */}
                    <div className='flex flex-col'>
                        <label htmlFor="">Full name</label>
                        <input type="text" className='border p-1 rounded pl-2' placeholder='Full Name' />
                    </div>
                    {/* Number */}
                    <div className='flex flex-col'>
                        <label htmlFor="">Number</label>
                        <input type="number" className='border p-1 rounded pl-2' placeholder='Phone number' />
                    </div>
                    {/* Email */}
                    <div className='flex flex-col'>
                        <label htmlFor="">Email</label>
                        <input type="email" className='border p-1 rounded pl-2' placeholder='Email' />
                    </div>
                    {/* password */}
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="">Password</label>
                        <input type="password" className='border p-1 rounded pl-2' placeholder='Password' />
                        <input type="password" className='border p-1 rounded pl-2' placeholder='Conform Password' />

                    </div>

                    <button className='border w-full py-2 bg-transparent backdrop-blur-3xl hover:btn btn-primary mt-6 rounded-sm text-xl'>Sign Up</button>
                </fieldset>
                <div className='flex items-center justify-center mt-5'>
                    <p className='text-[13px] mr-3 text-gray-300'>Don't have an any account yet?</p>
                    <button className=' cursor-pointer hover:text-red-600'>Log in</button>
                </div>
            </div>
        </div>
    );
};

export default SignUp;