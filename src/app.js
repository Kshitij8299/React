import React from "react";
import ReactDOM from "react-dom/client"
import Header from "./components/Header";
import { AboutUs } from "./components/AboutUs";
import Body from "./components/Body";
import { Error } from "./components/Error";
import ResturantCard from "./components/ResturantCard";
import { createBrowserRouter, RouterProvider,Outlet } from "react-router-dom";
import Contactus from "./components/Contactus";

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

const AppLayout =() =>{
    return(
        <div className="app">
            <Header/>
            <Outlet/>
        </div>
    )
}

// this configration is this paths
const appRouter = createBrowserRouter(
    [
        {
            path:"/",
            element:<AppLayout/>,
            children:[
               {
                  path:"/",
                  element:<Body/>
               },  {
                  path:"/about",
                  element:<AboutUs/>
        }, {
                  path:"/Contact",
                  element:<Contactus/>
        }
            ],
            errorElement:<Error/>
        }
    ]
)

const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(<RouterProvider router={appRouter}/>);

