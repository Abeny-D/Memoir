"use client"
import {MoreVertical, ChevronLast, ChevronFirst} from "lucide-react"
import {useContext, createContext, useState, Dispatch, SetStateAction, ReactNode} from 'react';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import AvatarImage from '../../public/Avatar.png'
import FooterImage from '@/../public/footer-image.png'
import PushPinIcon from '@mui/icons-material/PushPin';


type SidebarContextType = {
    expanded: boolean;
    setExpanded: Dispatch<SetStateAction<boolean>>;
};

type SidebarItemProps = {
    icon: ReactNode;
    text: string;
    active?: boolean;
    alert?: boolean;
};


const SidebarContext = createContext<SidebarContextType>({
    expanded: false,
    setExpanded: () => {
    },
});


export default function Sidebar({children}: { children: ReactNode }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <aside className="h-screen sticky top-0">
            <nav className="h-full flex flex-col bg-gray-100 relative ">
                <div className="p-4 pb-2 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <img
                            src={AvatarImage.src}
                            className={`overflow-hidden transition-all rounded-2xl ${
                                expanded ? "w-10" : "w-10"
                            }`}
                            alt=""
                        />
                        <div>
                            <h2 className={`overflow-hidden  ${expanded ? "w-full" : "hidden"}`}>Skylar Rowe</h2>
                            <p className={`overflow-hidden text-xs ${expanded ? "w-full" : "hidden"}`}>Writer & Digital Creator</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setExpanded((curr) => !curr)}
                        className="absolute -right-3 top-5 z-99 bg-black text-gray-300 h-6 w-6 rounded-2xl flex items-center justify-center "
                    >
                        {expanded ? <NavigateBeforeIcon/> : <NavigateNextIcon/>}
                    </button>
                </div>

                <SidebarContext.Provider value={{expanded, setExpanded}}>
                    <ul className="flex-1 p-4">{children}</ul>
                </SidebarContext.Provider>

                <div className="flex p-3 rounded-2xl w-auto">
                    <img
                        src={FooterImage.src}
                        alt=""
                        className={`w-10 h-10 rounded-md ${expanded ? "w-50 h-40" : "hidden"}`}
                    />
                </div>
            </nav>
        </aside>
    )
}

export function SidebarItem({icon, text, active = true, alert = true}: SidebarItemProps) {
    const {expanded} = useContext(SidebarContext);


    return (
        <li
            className={`
        relative flex items-center py-2 px-3 my-1
        font-medium rounded-md cursor-pointer
        transition-colors group
        ${
                active
                    ? "bg-gradient-to-tr bg-white text-black"
                    : "hover:bg-indigo-50 text-gray-600"
            }
    `}
        >
            {icon}
            <span
                className={`overflow-hidden transition-all ${
                    expanded ? "w-52 ml-3" : "w-0"
                }`}
            >
        {text}
      </span>
            {alert && (
                <div
                    className={`absolute right-2 w-2 h-2 rounded bg-indigo-400 ${
                        expanded ? "" : "top-2"
                    }`}
                />
            )}

            {!expanded && (
                <div
                    className={`
          absolute left-full rounded-md px-2 py-1 ml-6
          bg-indigo-100 text-indigo-800 text-sm
          invisible opacity-20 -translate-x-3 transition-all
          group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
      `}
                >
                    {text}
                </div>
            )}
        </li>
    )
}
