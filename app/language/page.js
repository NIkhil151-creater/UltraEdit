"use client"
import React from 'react'
import { useState } from 'react'

const page = () => {

    const [lang, setLang] = useState([
        { lang : "Code (General)" },
        { lang : "Text Editor" },
        { lang : "Hex/Binary" },
        { lang : "HTML" },
        { lang : "CSS" },
        { lang : "Unix Shell Scripts" },
        { lang : "PL/SQL" },
        { lang : "EDI" },
        { lang : "C++" },
        { lang : "PHP" },
        { lang : "XML" },
        { lang : "Markdown" },
        { lang : "SAS" },
        { lang : "Visual Basic (VB/VBA)" },
    ])

  return (
    <div>
        <div className="font-medium text-[48px] text-[#222] max-w-[70%] mx-auto text-center py-10">Text Editing for all Programming Languages</div>
        <div className="text-[24px] text-[#222] font-medium max-w-[90%] mx-auto text-center">Name your programming or development language, UltraEdit likely supports it.</div>
        <div className="max-w-[75%] my-10 text-[18px] text-[#2e2e2e] font-medium mx-auto text-center">Working with multiple large resource files at once, quick editing on the fly , and anything your work requires, UltraEdit makes development more efficient.</div>
        <div className="">
            <ul className='flex flex-col gap-5 items-center justify-center text-[18px] text-[#00b6d1] font-medium'>
                {lang.map(item => 
                    <li key={item.lang}>{item.lang}</li>
                )}
            </ul>
        </div>
        <div className="my-10 text-[#2e2e2e] text-[18px] font-medium flex items-center justify-center text-center">
            We also provide world-class support and a range of helpful features....
        </div>
    </div>
  )
}

export default page
