/* eslint-disable jsx-a11y/alt-text */
let elmStyle = {
    border: "2px solid rgb(18, 158, 113)",
    margin: "15px auto",
    padding: "10px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-around"
};

export default function SideMenu() {
    return (
        <div style={elmStyle}>
            <Btns title="آخر المقالات" >
                <div>
                    <span>😄😄😄</span>
                </div>
            </Btns>
            <Btns title="الأكثر قراءة" >
                <img style={{
                    width: "90px",
                    height: "60px",
                    borderRadius: "15px",
                }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROHxYft1f_Ln_y_scKnh8-g5rLMmce7JKyPQ&s" />
            </Btns>
            <Btns title="مميز" />
            <Btns title="مفالات الأسبوع" />
            <Btns />
            <Btns />
            <Btns />

        </div>
    );


}

let btnStyle = {
    background: "rgb(158, 18, 151)",
    color: "white",
    borderRadius: "15px",
    margin: "5px",
    padding: "5px",
    width: "150px",
    height: "100px",
    direction: "rtl"

}

function Btns({ title, children }) {
    return (<div>
        {title == null || title === "" ? (<div></div>) : (<button style={btnStyle}>{title}{children}</button>)}
    </div>);


}