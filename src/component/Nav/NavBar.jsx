
import React, { useState } from 'react';
import Link from "./Link"
import { Menu, X } from 'lucide-react';


const NavBar = () => {

    const dataArray = [
        { id: 1, name: "Home", path: "/home" },
        { id: 2, name: "About", path: "/about" },
        { id: 3, name: "Services", path: "/services" },
        { id: 4, name: "Contact", path: "/contact" },
        { id: 5, name: "Blog", path: "/blog" }
    ];

    const links = dataArray.map((item) => <Link key={item.id} item={item}></Link>)

    const [open, setOpen] = useState(false);

    return (
        <div className='h-20 border bg-white '>
            <div className='container mx-auto flex text-black justify-between rounded-l-2xl'>
                {/* Left side */}
                <div className='flex text-center items-center'>
                    {/* logo */}
                    <img className='h-20 w-28 ' src="/src/assets/car_logo_login.jpg" alt="" />
                    <h1 className='text-2xl font-bold'>Smart Vehicle</h1>
                </div>
                <ul className={`absolute duration-1000 md:hidden bg-transparent backdrop-blur-2xl z-20 right-3 p-9 ${open ? "top-20" : "-top-40"}`}>
                    {
                        open && links
                    }

                </ul>

                {/* link */}

                <div className=' flex items-center '>
                    <div className='md:hidden'>
                        <button onClick={() => setOpen(!open)} className='mr-4'>{open ? <X></X> : <Menu></Menu>}</button>
                    </div>
                    <ul className='hidden md:flex gap-6 justify-center items-center text-xl font-bold'>
                        {links}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default NavBar;