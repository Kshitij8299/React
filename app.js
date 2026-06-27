import React from "react";
import ReactDOM from "react-dom/client"


// const heading= React.createElement("h1",{id:"header"},"hello world by react");

// const paret = React.createElement(
//     "div",
//     {id:"parent"},
//     React.createElement(
//         "div",
//         {id:"child"},[
//                               //React.createElement("h1",{},"uhviu")));
//          React.createElement("h1",{},"uhviu"),
//          React.createElement("h1",{},"uhviu")]
//         )
//     );


// const parent = React.createElement(
//     "div",{id:"parent"},[
//         React.createElement("div",{id:"child"},[
//                 React.createElement("h1",{},"h1 fsvsfvk tag"),
//                 React.createElement("h2",{},"h2 tag")
//             ]),
//              React.createElement("div",{id:"child"},[
//                 React.createElement("h1",{},"h1 tag"),
//                 React.createElement("h2",{},"h2 tag")
//             ])
//     ]
// )
// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);

// jsx is not like HTML in javascript(only html like & xml like syntax)
// const jsxHeading=<h1 id="heading">using jsx </h1>;

// react element

// const heading =(
//     <h1 className="head">react element
//     </h1>
// );
// react functional component

// const HeadingComponent =() =>{
//     return <h1>Namaste react functionc component</h1>;  //1
// };
// both are same

// const HeadingComponent2 =() =>(
//     <div id="conatainer">
// <h1>Namaste react functionc component</h1>
// <h2>h2</h2>
// </div>
// );     //2



// when we have 2 functional component   or component composition

// const HeadingComponent1 =()=>(
//         <h1>React functional component 1</h1>
// )
// const HeadingComponent2 =()=>(
//     <div>
//     <HeadingComponent1/>

//     <h1>React functional component 2</h1>
// </div>
// )



//javascript expreesion between jsx

// const number = 100;

// const HeadingComponent=()=>(
//     <div id="head">
//         <h2>{number} </h2>     
//         <h1>hfudh</h1>
//     </div>
// )

const Header =() =>{
    return(
        <div className="header">
            <div className="logo-container">
                <img className="logo" src="https://www.designevo.com/res/templates/thumb_small/quick-takeaway-icon.webp" />
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>Cart</li>
                    <li>Contact Us</li>
                    <li>About Us</li>
                </ul>
            </div>
        </div>
    )
}

// const ResturantCard = (props) =>{
//     const {resData}=props;
//     return(
//         <div className="resturant-card">
//             <img className="resturant-logo" src="https://img.magnific.com/free-vector/burger-mascot-logo-design_779267-1066.jpg?semt=ais_hybrid&w=740&q=80"/>
//             <h3>{resData.data.name}</h3>
//             <h5>{resData.data.crisine}</h5>
//             <h5>{resData.data.rating} Start</h5>
//             <h5>{resData.data.time}min</h5>
//         </div>
//     )   
// }

const ResturantCard = (props) =>{
    const {resData}=props;
    const {name,crisine,time,rating}=resData?.data
    return(
        <div className="resturant-card">
            <img className="resturant-logo" src="https://img.magnific.com/free-vector/burger-mascot-logo-design_779267-1066.jpg?semt=ais_hybrid&w=740&q=80"/>
            <h3>{name}</h3>
            <h5>{crisine}</h5>
            <h5>{rating} Start</h5>
            <h5>{time}min</h5>
        </div>
    )   
}


const resObject=[
    {
        type: "reaturant",
        data:{
            name:"kfc",
            crisine:"bread,omlet,tika",
            rating:"4",
            time:"30"
        }
    },
    { type: "reaturant",
        data:{
            name:"blinkit",
            crisine:"breadomlet,omletroti,chickentika",
            rating:"3.9",
            time:"32"
        }},{ type: "reaturant",
        data:{
            name:"zommato",
            crisine:"alubhujiya,sabji,panir tika",
            rating:"4",
            time:"30"
        }},{ type: "reaturant",
        data:{
            name:"anpurna",
            crisine:"chai,samosa0,tika",
            rating:"4.2",
            time:"135"
        }}
]

// const ResturantCard = ({resName,cuisine,rating,time}) =>{
//     return(
//         <div className="resturant-card">
//             <img className="resturant-logo" src="https://img.magnific.com/free-vector/burger-mascot-logo-design_779267-1066.jpg?semt=ais_hybrid&w=740&q=80"/>
//             <h3>{resName}</h3>
//             <h5>{cuisine}</h5>
//             <h5>{rating}</h5>
//             <h5>{time}</h5>
//         </div>
//     )   
// }
const Body =() =>{
    return(
        <div className="body">
            <div className="search">Search</div>
            <div className="Resturant-container">

                {resObject.map((reaturant)=>
                         (<ResturantCard resData={reaturant}/>
                ))}
            </div>
        </div>

    )
}

const AppLayout =() =>{
    return(
        <div className="app">
            <Header/>
            <Body/>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(<AppLayout/>);

