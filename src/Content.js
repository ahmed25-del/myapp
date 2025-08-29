let elmStyle = {
  border: "2px solid rgb(18, 158, 113)",
  margin: "10px auto",
  padding: "10px",
  textAlign: "center",
};
export default function Post({
  title = "no Title",
  desc = "no post body",
  children,
}) {
  return (
    <div style={elmStyle}>
      <h3>{title}</h3>
      {children}
      <hr />
      <h6>{desc}</h6>
    </div>
  );
}
