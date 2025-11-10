export default function About() {
  return (
    <div style={styles.page}>
      <h1>Tentang Kami 💻</h1>
      <p>Kami membuat website sederhana dengan React Router.</p>
    </div>
  );
}

const styles = {
  page: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E0F2FE",
  },
};
