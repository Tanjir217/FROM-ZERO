import React from "react"
import Button from "./Button"

function Navbar(){
    return(
        <div className="">
            <div className="border rounded-xl p-4 items-center flex justify-between bg-[#0D1428]">
                <div className="logo text-3xl font-semibold text-white">
                    NOVA/SPACE
                </div>
                <div className="flex gap-40 items-center">
                    <div className="options">
                        <ul className="flex items-center gap-10 font-medium text-gray-500 cursor-pointer">
                            <li>Product</li>
                            <li>How it works</li>
                            <li>Our vision</li>
                        </ul>
                    </div>
                    <div className="Button">
                        {/* <button></button> */}
                        <Button
                        className = "text-white text-lg p-4"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Navbar