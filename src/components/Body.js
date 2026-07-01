import React from "react";
import { useEffect, useState } from "react";
import ResturantCard from "./ResturantCard";
import Shimmer from "./Shimmer"

// local state variable-super powerful variable
const Body =() =>{
    const [reslist,setresList] = useState([]);
    const [filterSearch,setfilterSearch] = useState();

    const [searchText,setsearchText]= useState("");

//whenever state variale update, rect trigger a reconcilation cycle (rerender the component)

    useEffect(()=>{
        fetchData();
    },[]);

        const fetchData = async() =>{
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.9615398&lng=79.2961468&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const json= await data.json();
    //optional chaning
        setresList(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setfilterSearch(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
      };

 return reslist.length===0 ? (<Shimmer/>):(
        <div className="body">
            <div className="filter">
                <div className="search">
                    <input type="text" className="search-box" 
                    value={searchText} 
                    onChange={(e)=>{
                        setsearchText(e.target.value);
                    }}
                    />
                    <button onClick={()=>{ console.log(searchText)
                        //filter the restaurant card and update ui &search data
                    const filterSearch= reslist.filter((res)=> {return res.info.name.toLowerCase().includes(searchText.toLowerCase())})
                        setfilterSearch(filterSearch)
                    }}>search</button>
                </div>
                <button className="filter-btn" onClick={()=>{
                    const filterList=reslist.filter((res)=> {return (res.info.avgRating>4)})
                    setresList(filterList)
                }}>Top rated Resturant</button>
            </div>
            <div className="Resturant-container">
           
                {filterSearch.map((restaurant)=>
                         (<ResturantCard key={restaurant.info.id} resData={restaurant}/>
                ))}
            </div>
        </div>
    )
}
export default Body;