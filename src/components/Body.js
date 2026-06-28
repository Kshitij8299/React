import { useState } from "react";
import { resObject } from "../utils/mockData";
import ResturantCard from "./ResturantCard";
const Body =() =>{
    let [reslist,setresList] = useState(resObject);
    return(
        <div className="body">
            <div className="filter">
                <button className="filter-btn" onClick={()=>{
                    const filterList=reslist.filter((resData)=>resData.data.rating>=4);
                    setresList(filterList)
                }}><h3>Top rated Resturant</h3></button>
            </div>
            <div className="Resturant-container">

                {reslist.map((reaturant)=>
                         (<ResturantCard key={reaturant.data.id}resData={reaturant}/>
                ))}
            </div>
        </div>

    )
}
export default Body;