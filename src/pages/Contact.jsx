export default function Contact() {
  return (
    <div style={styles.page}>
      <h1>Hubungi Kami 📞</h1>
      <p>Email: info@contoh.com</p>
      <p>Telepon: 0812-3456-7890</p>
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
    backgroundColor: "#FEF9C3",
  },
};
