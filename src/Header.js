let elmStyle = {
    width: "90%",
    margin: "10px auto",
    padding: "15px",
    backgroundColor: "teal",
    color: "white",
    display: "flex",
    justifyContent: "center",
}

export default function Header() {
    return (
        <div style={elmStyle}>
            <h1>Tarmeez Academy</h1>
        </div>
    );

}