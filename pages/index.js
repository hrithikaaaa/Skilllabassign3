import Header from "../components/Header";
import Footer from "../components/Footer";
import MoodList from "../components/MoodList";
import Section from "../components/Section";

export default function HomePage() {
  const moods = [
    { date: "2026-02-20", mood: "😄", description: "Feeling happy today!" },
    { date: "2026-02-19", mood: "😴", description: "Very tired after work." },
    { date: "2026-02-18", mood: "😎", description: "Chilled and relaxed." },
  ];

  return (
    <div>
      <Header />

      <Section>
        <MoodList moods={moods} />
      </Section>

      <Footer />
    </div>
  );
}