"use client"
import React from 'react'
import { useState } from 'react';
import Image from 'next/image'
import Link from 'next/link'
import { CiGlobe } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { MdCancel } from "react-icons/md";

const Navbar = () => {

    const [searching, setSearching] = useState(false)

    return (
        <div className='border border-[#cecece] mx-4 my-6 rounded-sm bg-[#F6F6F6] px-2 py-2 flex items-center justify-between sticky top-6'>
            <div className='logo cursor-pointer'>
                <Link href="/">
                    <Image src="/UE_Site-Logo-1.png" alt='Site Logo' width={150} height={150} />
                </Link>
            </div>
            <div className="options">
                <ul className='flex gap-5 text-shadow-md'>
                    <li className='px-3 py-1 hover:bg-[#E5E5E5] hover:text-[#2e2e2e] rounded-sm cursor-pointer'><Link href="/">Home</Link></li>
                    <li className='px-3 py-1 hover:bg-[#E5E5E5] hover:text-[#2e2e2e] rounded-sm cursor-pointer'><Link href="/downloads">Products</Link></li>
                    <li className='px-3 py-1 hover:bg-[#E5E5E5] hover:text-[#2e2e2e] rounded-sm cursor-pointer'><Link href="/support">Support</Link></li>
                    <li className='px-3 py-1 hover:bg-[#E5E5E5] hover:text-[#2e2e2e] rounded-sm cursor-pointer'><Link href="/language">Learn</Link></li>
                    <li className='px-3 py-1 hover:bg-[#E5E5E5] hover:text-[#2e2e2e] rounded-sm cursor-pointer'><Link href="/about">About</Link></li>
                </ul>
            </div>
            {searching ?
                <div className="flex gap-3 items-center justify-center transition duration-1000 ease-in-out">
                    <input type="text" className="border rounded-sm p-1" name="input" id="input" placeholder="Search..." />
                    <button onClick={() => setSearching(false)}>
                    <MdCancel className="text-2xl" />
                    </button>
                </div>
                :
                <div className="other-things text-sm flex gap-3 items-center justify-center transition duration-1000 ease-in-out">
                    <button className='bg-[#FFD741] px-4 py-2 rounded-sm hover:bg-yellow-300 hover:text-zinc-800 cursor-pointer'><Link href="/downloads">Download</Link></button>
                    <div className="english flex items-center justify-center gap-2 text-shadow-md text-[16px] px-2 py-1 hover:bg-[#E5E5E5] hover:text-[#2e2e2e] rounded-sm cursor-pointer">
                        <CiGlobe width="30" height="30" />
                        <span>English</span>
                    </div>
                    <button className='text-xl mr-3' onClick={() => setSearching(true)}><CiSearch /></button>
                </div>}
        </div>
    )
}

export default Navbar
