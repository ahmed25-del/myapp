/* eslint-disable jsx-a11y/alt-text */
let elmStyle = {
  border: "2px solid rgb(18, 158, 113)",
  margin: "15px auto",
  padding: "10px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "space-around",
};

export default function SideMenu() {
  const categories = [
    {
      id: 1,
      title: "آخر المقالات",
      children: (
        <div>
          <span>😄😄😄</span>
        </div>
      ),
    },
    {
      id: 2,
      title: "الأكثر قراءة",
      children: (
        <img
          style={{
            width: "90px",
            height: "60px",
            borderRadius: "15px",
          }}
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROHxYft1f_Ln_y_scKnh8-g5rLMmce7JKyPQ&s"
        />
      ),
    },
    {
      id: 3,
      title: "مميز",
    },
    {
      id: 4,
      title: "مفالات الأسبوع",
    },
  ];
  const myButtonsList = categories.map((button) => {
    return (
      <Btns key={button.id}>
        {button.title}
        {button.children}
      </Btns>
    );
  });

  return <div style={elmStyle}>{myButtonsList}</div>;
}

let btnStyle = {
  background: "rgb(158, 18, 151)",
  color: "white",
  borderRadius: "15px",
  margin: "5px",
  padding: "5px",
  width: "150px",
  height: "100px",
  direction: "rtl",
};

function Btns({ title, children }) {
  return (
    <button style={btnStyle}>
      {title}
      {children}
    </button>
  );
}
