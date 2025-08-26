// // eslint-disable-next-line import/no-anonymous-default-export
// export default function (props) {

//     return (
//         <>
//             <div style={{
//                 background: "white",
//                 color: "black",
//                 borderRadius: "15px",
//                 margin: "10px",
//             }}>
//                 <h3>{props.name}</h3>
//                 <h5>{props.email}</h5>
//                 <h6>{props.date}</h6>
//                 <hr />
//                 <p>{props.desc}</p>
//             </div>
//         </>
//     );
// }



//function ({name,email,date,desc}) {
//this is like this const name= props.name .....


// eslint-disable-next-line import/no-anonymous-default-export
export default function ({ name, email, date, desc = "no description", children }) {
    return (
        <>
            <div style={{
                background: "white",
                color: "black",
                borderRadius: "15px",
                margin: "10px",
            }}>
                <h3>{name}</h3>
                <h5>{email}</h5>
                <h6>{date}</h6>
                <hr />
                <p>{desc}</p>
                {children}
            </div>
        </>
    );
}