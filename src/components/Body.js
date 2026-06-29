import { useEffect, useState } from "react";
import { resObject } from "../utils/mockData";
import ResturantCard from "./ResturantCard";

// local state variable-super powerful variable
const Body =() =>{
    let [reslist,setresList] = useState();

    useEffect(()=>{
        fetchData();
    },[]);

      const fetchData = async() =>{
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.6139&lng=77.2090");
        const json= await data.json();
    //optional chaning
        setresList(json?.data?.card[2]?.data?.data?.card);
      };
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