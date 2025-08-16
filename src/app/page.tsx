import TemporaryDrawer from "@/components/side-bar";
import Sidebar, {SidebarItem} from "@/components/new";
import {Home as HomeIcon} from "lucide-react";
import Button from "@mui/material/Button";
import SearchIcon from '@mui/icons-material/Search';


export default function Home() {


    return (
        <div className="p-10 bg-gray-50">
            <div className="flex flex-col items-center p-10 max-w-2xl mx-auto gap-4">
                <p className="text-xs text-black bg-gray-100 text-center w-auto p-1 rounded-2xl">from the desktop of
                    Skylar</p>
                <h1 className="text-6xl">Ideas and insights for the modern creator.</h1>
                <div className="flex justify-between gap-4 ">
                    <input type="email" placeholder="Your email" className="bg-white rounded-2xl p-2 w-full"/>
                    <button className="bg-black text-white p-2 rounded-2xl hover:bg-gray-500">Subscribe</button>

                </div>
                <p className="text-xs text-gray-95000">No spam, unsubscribe anytime</p>


            </div>
            <div className="">
                <div className=" p-6 flex items-center justify-between py-2 px-4 rounded-lg">
                    <div className="flex gap-4">
                        <button className="btn btn-sm rounded-sm btn-active">All</button>
                        <button className="btn btn-sm rounded-sm">Audience</button>
                        <button className="btn btn-sm rounded-sm">Writing</button>
                        <button className="btn btn-sm rounded-sm">Business</button>
                        <button className="btn btn-sm rounded-sm">Mindset</button>
                    </div>
                    <div className="bg-white btn-sm rounded-sm p-1.5">
                        <SearchIcon /><input type="search" placeholder={`Search`} />
                    </div>
                </div>
            </div>
        </div>
    );
}
