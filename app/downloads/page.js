"use client"
import React from 'react'
import { useState } from 'react';
import Image from 'next/image'
import { FaWindows } from "react-icons/fa";
import { FaApple } from "react-icons/fa";
import { FaLinux } from "react-icons/fa";

const page = () => {

    const [tools, setTools] = useState([
        { title: "UltraCompare", desc: "Text, file, folder compare", src: "/UC.png" },
        { title: "UEStudio", desc: "The ultimate Git toolset", src: "/UES.png" },
        { title: "UltraFinder", desc: "Powerful file/folder search", src: "/UF.png" },
        { title: "UltraFTP", desc: "Powerful FTP client", src: "/UFTP.png" }
    ])

    return (
        <div>

            <div className="heading font-semibold text-5xl max-w-fit mx-auto my-10">UltraEdit Tools & Free Trials</div>

            <div className="tool  p-5 w-1/3 flex flex-col items-center justify-center text-center gap-2 mt-20 mx-auto">
                <div className="top flex gap-3">
                    <Image src="/mainLogo.png" alt='Main Logo' height={40} width={50} />
                    <div className="text-[#2e2e2e] text-[35px] font-bold">UltraEdit</div>
                    <div className="logos text-[#808080] flex items-center justify-center gap-1">
                        <FaWindows />
                        <FaApple />
                        <FaLinux />
                    </div>
                </div>
                <div className="middle text-base/5">
                    Secure and versatile text, code and hex editor. Exceptional in editing large files.
                </div>
                <div className="bottom flex gap-2">
                    <button className=" py-1 px-4 rounded-md bg-[#ffd741] text-[#2e2e2e] font-medium hover:bg-[#f7cb14] hover:text-black transition duration-500">
                        Download free trial
                    </button>
                    <button className="px-4 py-1 rounded-md bg-[#f2f0ec] hover:bg-[#b9b8b76b] transition duration-500 font-medium">
                        Learn more
                    </button>
                </div>
            </div>

            <div className="tools flex flex-wrap gap-1 w-10/12 mx-auto">
                {tools.map(item =>
                    <div className="tool p-5 w-1/3 flex flex-col items-center justify-center text-center gap-2 mt-20 mx-auto" key={item.title}>
                        <div className="top flex gap-3">
                            <Image src={item.src} alt='Main Logo' height={40} width={50} />
                            <div className="text-[#2e2e2e] text-[35px] font-bold">{item.title}</div>
                            <div className="logos text-[#808080] flex items-center justify-center gap-1">
                                <FaWindows />
                                <FaApple />
                                <FaLinux />
                            </div>
                        </div>
                        <div className="middle text-base/5">
                            {item.desc}
                        </div>
                        <div className="bottom flex gap-2">
                            <button className=" py-1 px-4 rounded-md bg-[#ffd741] text-[#2e2e2e] font-medium hover:bg-[#f7cb14] hover:text-black transition duration-500">
                                Download free trial
                            </button>
                            <button className="px-4 py-1 rounded-md bg-[#f2f0ec] hover:bg-[#b9b8b76b] transition duration-500 font-medium">
                                Learn more
                            </button>
                        </div>
                    </div>
                )}
            </div>

        </div>
    )
}

export default page
