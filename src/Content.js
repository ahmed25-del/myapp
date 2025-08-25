let elmStyle = {
    border: "2px solid rgb(18, 158, 113)",
    margin: "15px auto",
    padding: "10px",
};
export default function Post() {
    return (
        <div style={elmStyle}>
            <h3>This is the post Title</h3>
            <hr />
            <h6>This is the post body</h6>
        </div>
    );
}