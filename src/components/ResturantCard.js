import { RESLOGO_URL } from "../utils/constants";
const ResturantCard = (props) =>{
    const {resData}=props;
    const {name,crisine,time,rating}=resData?.data
    return(
        <div className="resturant-card">
            <img className="resturant-logo" src={RESLOGO_URL}/>
            <h3>{name}</h3>
            <h5>{crisine}</h5>
            <h5>{rating} Start</h5>
            <h5>{time}min</h5>
        </div>
    )   
}
export default ResturantCard;