const element = React.createElement("h1", {id:"first", className:"Rahul", style:{backgroundColor:"blue", fontSize:"30px", color:"white"}},"Hello Coder Army");
const element2 = React.createElement("h2", {id:"second", className:"Rahul", style:{backgroundColor:"black", fontSize:"25px", color:"white"}},"Keep Going");

const Reactroot = ReactDOM.createRoot(document.getElementById('root'));

// Reactroot.render(element);
// Reactroot.render(element2);

const div1 = React.createElement('div',{},[element,element2]);
Reactroot.render(div1);

// Note: One time ma euta element matra render hune ho.

// Supoose I want to create like this; (not part of React)
{/* <div>
    <div>
        <h1>
            <p>How are you?</p>
        </h1>
    </div>
</div> */}

// JSX(JavaScript XML) : Additional property. HTML ko form ma code lekhna help garxa. Lator on converts into React Code. 