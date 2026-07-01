import { RESLOGO_URL } from "../utils/constants";
const ResturantCard = (props) =>{
    const {resData}=props;
    const {name,cuisines,avgRating,cloudinaryImageId,costForTwo}=resData?.info
    return(
        <div className="resturant-card">
            <img className="resturant-logo" src={RESLOGO_URL+cloudinaryImageId}/>
            <h3>{name}</h3>
            <h5>{cuisines}</h5>
            <h5>{avgRating} Start</h5>
            <h5>{costForTwo}</h5>
        </div>
    )   
}
export default ResturantCard;