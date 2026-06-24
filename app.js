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


const parent = React.createElement(
    "div",{id:"parent"},[
        React.createElement("div",{id:"child"},[
                React.createElement("h1",{},"h1 fsvsfvk tag"),
                React.createElement("h2",{},"h2 tag")
            ]),
             React.createElement("div",{id:"child"},[
                React.createElement("h1",{},"h1 tag"),
                React.createElement("h2",{},"h2 tag")
            ])
    ]
)
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);