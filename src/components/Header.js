import { useEffect, useState } from "react"
import {LOGO_URL} from "../utils/constants"

const Header =() =>{

const [btnName,setbtnName]= useState("login");

useEffect(()=>{
console.log("useeffect called"); 
},[btnName])  //if no depeanecy array ,useeffecr is called every render
//if dependency aray is empty []array = useeffect is called on initial render (just once)
//if the dependency array is [btnName]=> called eveytime when btnName is updated

    return(
        <div className="header">
            <div className="logo-container">
                <img className="logo" src={LOGO_URL} />
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>Cart</li>
                    <li>Contact Us</li>
                    <li>About Us</li>
                    <button className="login" onClick={()=>{
                     btnName==="login" ?  
                     setbtnName("logout"):setbtnName("login");}
                        }>{btnName} </button>
                </ul>
            </div>
        </div>
    )
}
export default Header;