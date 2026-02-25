import MoodCard from "./MoodCard";

export default function MoodList({ moods }) {
  return (
    <div style={styles.container}>
      {moods.map((item, index) => (
        <MoodCard
          key={index}
          date={item.date}
          mood={item.mood}
          description={item.description}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
};
