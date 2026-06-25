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

const AppLayout =() =>{
    return(
        <div class="app">
            <Header/>

        </div>
    )
}



const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(<HeadingComponent/>);

