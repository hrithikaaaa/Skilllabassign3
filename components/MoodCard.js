export default function MoodCard({ date, mood, description }) {
  const getMoodColor = () => {
    switch (mood) {
      case "😄":
        return "#FFD93D"; // yellow
      case "😴":
        return "#D3D3D3"; // gray
      case "😎":
        return "#6BCBFF"; // blue
      default:
        return "#FFFFFF"; // white
    }
  };

  return (
    <div style={{ ...styles.card, backgroundColor: getMoodColor() }}>
      <div style={styles.emoji}>{mood}</div>
      <div style={styles.date}>{date}</div>
      <div style={styles.description}>{description}</div>
    </div>
  );
}

const styles = {
  card: {
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "220px",
  },
  emoji: {
    fontSize: "40px",
  },
  date: {
    fontWeight: "bold",
    marginTop: "10px",
  },
  description: {
    marginTop: "8px",
    fontSize: "14px",
  },
};
