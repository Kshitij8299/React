import { resObject } from "../utils/mockData";
import ResturantCard from "./ResturantCard";
const Body =() =>{
    return(
        <div className="body">
            <div className="search">Search</div>
            <div className="Resturant-container">

                {resObject.map((reaturant)=>
                         (<ResturantCard key={reaturant.data.id}resData={reaturant}/>
                ))}
            </div>
        </div>

    )
}
export default Body;