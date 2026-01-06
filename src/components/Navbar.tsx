import React, { useEffect, useRef, useState, type JSX } from 'react'
import { FaMoon } from "react-icons/fa";
import { IoMdSunny } from "react-icons/io";
import { FaSearch } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { getFilteredNews } from '../redux/slices/newsSlice';
import type { AppDispatch } from '../redux/store';
import { useNavigate } from 'react-router-dom';



function Navbar() {

    const navigate = useNavigate();

    const categories = [
        "business",
        "entertainment",
        "general",
        "health",
        "science",
        "sports",
        "technology"
    ];
    const [theme, setTheme] = useState(false);
    const [category, setCategory] = useState<string>("general");

    const dispatch = useDispatch<AppDispatch>();
    useEffect(() => {
        dispatch(getFilteredNews(category))
    }, [category])

    useEffect(() => {
        const body = document.querySelector("body");

        if (theme) {
            if (body) {
                body.style.backgroundColor = "black";
                body.style.color = "white";
            }

        }
        else {
            if (body) {
                body.style.backgroundColor = "white";
                body.style.color = "black";
            }
        }
    }, [theme])


    const chanceTheme = () => {
        setTheme(prev => !prev);
    };


    return (
        <div className={`w-full h-12 flex flex-row justify-around lg:justify-between items-center px-1 sm:px-2 md:px-24 lg:px-6 xl:px-8 border-b-3 border-b-gray-300 ${theme ? "bg-black text-white" : "bg-white text-black"
            }`} >
            <div>
                <h1 onClick={() => navigate("/")} className='text-blue-600 font-bold text-sm lg:text-2xl px-12 lg:px-0 '>NewsApp</h1>
            </div>
            <div className='flex flex-row gap-8 hidden lg:flex '>
                {
                    categories.map((c) => (
                        <p key={c} onClick={() => setCategory(c)} className={`${category === c ? "text-blue-500 font-bold" : "hover:text-blue-600"}`} >
                            {c}
                        </p>
                    ))
                }
            </div>
            <div className='flex flex-row items-center '>
                <div className='flex flex-row  bg-gray-300 rounded-2xl p-1.5 items-center mx-12 lg:mx-0'>
                    <FaSearch size={20} className={`${theme ? "text-blue-500" : "text-black"}`} />
                    <input type="text" placeholder='Serch news...' className='outline-none ml-2 cursor-pointer w-20 lg:w-70 text-12 placeholder:text-xs placeholder:text-left' />
                </div>
                <button onClick={chanceTheme} className={`w-24 lg:w-12 h-8 rounded-2xl ml-4 cursor-pointer bg-gray-300  mx-12 lg:mx-0 `}>
                    {
                        theme ? <IoMdSunny size={25} className='m-auto  text-blue-500' /> : <FaMoon size={20} className='m-auto' />
                    }
                </button>
            </div>
        </div>
    )
}

export default Navbar
