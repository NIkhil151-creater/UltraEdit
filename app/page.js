"use client"
import { useState } from "react";
import Image from "next/image";
import "./globals.css";
import { FaApple } from "react-icons/fa";
import { FaLinux } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { FaWindows } from "react-icons/fa";

export default function Home() {

	const [list, setList] = useState([
		{ name : "English", id : 1 },
		{ name : "German", id : 2 },
		{ name : "Italian", id : 3 },
		{ name : "Spanish", id : 4 },
		{ name : "French", id : 5 },
		{ name : "Brazilian Portuguese", id : 6 },
		{ name : "Chinese", id : 7 },
		{ name : "Traditional Chinese", id : 8 },
		{ name : "Japanese", id : 9 },
		{ name : "Korean", id : 10 },
	])

	return (
		<div className="">
			<div className="mainTitle  max-w-7/12 mx-auto my-15 text-center">
				<p className="flex items-center justify-center text-5xl my-8.5">Download UltraEdit for Windows <FaWindows /></p>
				<p className="text-gray-500 max-w-150 mx-auto text-[17px]">Download and try UltraEdit before you buy it! This download includes the full Windows version of the text editor.</p>
				<button className="border flex gap-3 items-center justify-center max-w-fit mx-auto my-10 py-3 px-5 rounded-md bg-[#FFD741]"> <FaApple /> <FaLinux /> Download Mac or Linux version <FaArrowRight /></button>
			</div>
			<div className="info max-w-fit mx-auto flex items-center justify-center gap-3 mb-5">
				<Image src="/mainLogo.png" alt="Logo" width={50} height={50}></Image>
				<p className="text-[#808080] text-2xl">Download UltraEdit</p>
				<p className="text-[#808080] text-lg">v2025.2 (released 2026-1-29) | Latest changes</p>
			</div>
			<div className="downloads flex flex-wrap max-w-fit mx-auto gap-10 items-center justify-center my-20">
				{list.map(item => 
					<div key={item.id} className="download max-w-1/2 px-30 py-10 bg-[#F2F0EC] flex flex-col items-center justify-center gap-4 rounded-3xl">
					<p className="text-xl font-medium">{item.name}</p>
					<button className="bg-[#FFD741] hover:bg-yellow-400 px-5 py-1 rounded-md">Download 64-bit</button>
					<p className="text-[10px]">SHA256</p>
				</div>
				)}
			</div>
		</div>
	);
}