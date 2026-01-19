import { Icon } from "@iconify/react"
import { useNavigate } from "react-router-dom"

export const Menu = () => {
    const MenuItems = ["About", "Menu", "Location", "Shop"]
    const navigate = useNavigate()
    return (
        <>
            <nav className="flex gap-20 w-full border border-gray-300 py-4 justify-between px-40 ">
                <div className="flex gap-10 items-center">
                    <Icon icon="material-symbols:coffee-maker" width="50" height="50" className="text-green-700"
                    onClick={()=> navigate("/")}/>
                    <h1 className="font-bold text-3xl">Aura Coffee</h1>
                </div>

                <ul className="flex gap-30 font-semibold text-xl text-gray-500 items-center">
                    {
                        MenuItems.map((menu) => (
                            <li key={menu} className="cursor-pointer border-b-2 border-transparent hover:text-blue-600 transition-all duration-300"> 
                                {menu}
                            </li>
                        ))
                    }
                </ul>
                <div className="flex gap-5 items-center justify-center">
                    <button className="py-2 px-5 bg-green-800 text-white font-semibold rounded-3xl cursor-pointer">Order Ahead</button>
                    <Icon icon="ic:baseline-shopping-bag" width="40" height="40" className="bg-gray-200 p-2 rounded-full"/>
                </div>
            </nav>
        </>
    )
}