import React from 'react'

const page = () => {
    return (
        <div>

            <div className="start mb-15">
                <div className='text-[48px] font-medium text-[#222] my-10 max-w-fit mx-auto'>Techanical <span className='font-bold'>Support</span> Options</div>
                <div className=" text-[24px] text-[#222] font-medium max-w-2/3 mx-auto text-center mb-10">The following resources are available to make your use of UltraEdit software easier..</div>
                <div className="info text-[18px] text-[#2e2e2e] font-medium max-w-9/12 mx-auto text-center">For more information and tips, please visit the Resources tab. Please check the following links before contacting UltraEdit support. Our support team responds to emails shortly, but you may find answers faster by checking our FAQ, power tips, manual, or forum</div>
            </div>

            <div className="when bg-[#F9F9F9] max-w-8/12 mx-auto text-[#222] py-3 px-4">
                <div className="ques text-[24px] font-medium">When to call for technical support?</div>
                <div className='text-[18px] text-[#2e2e2e] font-medium'>
                    <div className="mt-3">Because of the nature of tech support, we have found that it is best handled by our trained technical support staff via email.</div>
                    <div className=" mt-5">This paints to us a clear understanding of your issue and a way for us to reproduce, elevate, and track your issue using our Formal Tier System.</div>
                    <div className="mt-5">Most support requests are responded to within 60 minutes.</div>
                </div>
            </div>

            <div className="faq max-w-2/3 mx-auto">
                <div className="heading text-[32px] font-semibold text-[#222] my-10">
                    FAQ
                </div>
                <div className="text-[18px] text-[#2e2e2e] font-medium">
                    UltraEdit maintains a database of <span className='text-[#00b6d1]'>frequently asked questions (FAQ)</span>. You can search this database or browse the FAQ to see if your questions is listed there.
                </div>
                <div className="text-[24px] font-medium text-[#222] my-5">
                    UltraEdit PowerTips
                </div>
                <div className="text-[18px] text-[#2e2e2e] font-medium">
                    <span className="text-[#00b6d1]">PowerTips</span> help users get to the next level of UltraEdit. These quick tutorials cover the deeper aspects of the editor's features and functionality.
                </div>
                <div className="text-[18px] text-[#2e2e2e] font-medium my-5">
                    A mastery of these will streamline and perfect your text editing. It also introduces tibdits of information you may not have previously known about.
                </div>
                <div className="font-medium text-[24px] text-[#222]">
                    User-to-user community forum
                </div>
                <div className="my-5 text-[18px] text-[#2e2e2e] font-medium">
                    Ask your "How to" issues here. A lot of users will share your questions, and you might have answers to theirs.Use the forum search functions to search for a specific term or phrase.
                </div>
                <div className=" text-[18px] text-[#2e2e2e] font-medium mb-20">
                    <span className="font-bold">Note: </span>If you have a problem report, suggestion, or feature request you want specifically addressed by our support staff, please email us. The <span className="text-[#00b6d1]">forums</span> are exclusively user-based and are not regularly checked by the UltraEdit team.
                </div>
            </div>

        </div>
    )
}

export default page
