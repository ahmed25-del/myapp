import "./FirstComponentstyle.css";

export default function MyFirstComponenet() {
    const person = {
        name: "weal",
        age: 18
    }
    const elmStyle = {
        backgroundColor: "black",
        color: "white",
        padding: "15px",
        borderRadius: "15px",
        boxShadow: "0px 20px 10px blue"
    }
    return (
        <div>
            <h3 style={elmStyle} >hello {person.name}</h3>
            <h3 className="hello active">hello world</h3>

            <h3 className={person.name === "weal" ? "active" : "hello"}>hello weal</h3>
            <hr />
            <button style={{
                backgroundColor: "black",
                color: "white",
                padding: "15px",
                borderRadius: "15px",
                boxShadow: "0px 20px 10px blue"
            }} onClick={sayHello}>click here </button>
        </div>
    );
}

function sayHello() {
    alert("hello");
}