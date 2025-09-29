const parent = React.createElement("div", {id: "parent"}, 
[React.createElement("div", {id: "child"}, 
[React.createElement("h1", {id: "heading"},"hello child"),
React.createElement("h2", {id: "heading"},"hello two"),
React.createElement("h3", {id: "heading"},"hello three")]),

React.createElement("div", {id: "child2"}, 
[React.createElement("h1", {id: "heading"},"hello child"),
React.createElement("h2", {id: "heading"},"hello two"),
React.createElement("h3", {id: "heading"},"hello three")])]);

// const heading = React.createElement("h1",
//  {id:"heading", xyz:"abc"}, 
//  "Hello world from react");

console.log(parent); 

const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(heading);

root.render(parent);