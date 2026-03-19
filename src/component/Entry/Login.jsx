import React from 'react';

const Login = () => {
    return (
        <div className=' bg-[url("./src/assets/smart_main_bg.jpg")] bg-cover bg-center h-screen w-screen  flex justify-center items-center'>
            <div className='p-10 bg-transparent backdrop-blur-xl w-[400px] rounded-2xl'>
                <div className=' w-20 h-20 mx-auto '>
                    <img src="/src/assets/car_logo_login.jpg" className='rounded-full ' alt="" />
                </div>
                <h1 className='flex items-center justify-center text-3xl text-black font-bold mb-5'>Welcome Back</h1>
                <fieldset className='space-y-2'>
                    <div className='flex flex-col'>
                        <label htmlFor="">Email</label>
                        <input type="email" className='border p-1 rounded pl-2' placeholder='Email' />
                    </div>
                    <div className='flex flex-col'>
                        <label htmlFor="">Password</label>
                        <input type="password" className='border p-1 rounded pl-2' placeholder='Password' />
                    </div>
                    <button className='border w-full py-2 bg-transparent backdrop-blur-3xl hover:btn btn-primary mt-6 rounded-sm text-xl'>Log in</button>
                </fieldset>
                <div className='flex items-center justify-center mt-5'>
                    <p className='text-[13px] mr-3 text-gray-300'>Don't have an any account yet?</p>
                    <button className=' cursor-pointer hover:text-red-600'>Sign up</button>
                </div>
            </div>


        </div>
    );
};

export default Login;