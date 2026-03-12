import Header from "./components/Header";
import Profile from "./components/Profile";
import Skills from "./components/skills";
import Languages from "./components/languages";
import Experience from "./components/experience";
import Education from "./components/education";
import Footer from "./components/footer";

function App() {
  return (
    <div>
      <Header />

      <main>
        <Profile />
        <Skills />
        <Languages />
        <Experience />
        <Education />
      </main>

      <Footer />
    </div>
  );
}

export default App;
