let i = 0;
export default function MyButton() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "10px",
        gap: "10px",
      }}
    >
      <button onClick={math}>click here</button>
      <h1>{i}</h1>
    </div>
  );
}
function math() {
  i = i + 1;
  console.log(i);
}
