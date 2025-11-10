export default function Home() {
  return (
    <div style={styles.page}>
      <h1>Selamat Datang di Halaman Home 🌟</h1>
    </div>
  );
}

const styles = {
  page: {
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EEF2FF",
    flexDirection: "column",
  },
};
