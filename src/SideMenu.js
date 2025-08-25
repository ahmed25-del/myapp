let elmStyle = {
    border: "2px solid rgb(18, 158, 113)",
    margin: "15px auto",
    padding: "10px",
};

export default function SideMenu() {
    return (
        <div style={elmStyle}>
            <Btns />
            <Btns />
            <Btns />
            <Btns />
            <Btns />
            <Btns />
            <Btns />
            <Btns />
            <Btns />
            <Btns />
            <Btns />
            <Btns />
            <Btns />
            <Btns />
        </div>
    );


}

let btnStyle = {
    background: "rgb(158, 18, 151)",
    color: "white",
    borderRadius: "15px"
}

function Btns() {
    return <button style={btnStyle}>Tag button</button>
}