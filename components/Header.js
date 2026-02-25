export default function Header() {
  return (
    <header style={styles.header}>
      <h1>Emoji Mood Tracker</h1>
    </header>
  );
}

const styles = {
  header: {
    padding: "20px",
    textAlign: "center",
    backgroundColor: "#222",
    color: "white",
  },
};