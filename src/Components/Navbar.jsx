import React, { useState } from 'react';
import Link from './Link';
import { RiMenu2Line } from "react-icons/ri";
import { IoClose } from "react-icons/io5";

const Navbar = () => {

    const [open, SetOpen] = useState(false)

    const routes = [
        { id: 1, path: "/", name: "Home" },
        { id: 2, path: "/about", name: "About" },
        { id: 3, path: "/services", name: "Services" },
        { id: 4, path: "/contact", name: "Contact" },
        { id: 5, path: "/profile", name: "Profile" }
    ];



    return (
        <nav>
            <div className='md:hidden bg-blue-300 px-3 ' onClick={() => SetOpen(!open)} >
                {
                    open === true ? <IoClose className='text-2xl' />: <RiMenu2Line className='text-2xl' />
                }
            </div>

            <ul className={`md:flex bg-blue-300 duration-1000
            absolute 
            ${open ? 'top-6' : '-top-36'}
            md:w-full
              md:p-3 px-3`}>
                {
                    routes.map(route => <Link
                        key={route.id}
                        route={route}
                    ></Link>)
                }
            </ul>
        </nav>
    );
};

export default Navbar;