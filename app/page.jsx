import Header from '../components/Header';
import Home from '../components/Home';
import Projects from '../components/Projects';
import TechStack from '../components/TechStack';
import Experience from '../components/Experience';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import projects from '../data/projects';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <div id="home"><Home /></div>
        <div id="work"><Projects items={projects.slice(0, 4)} showViewAll /></div>
        <div id="stack"><TechStack /></div>
        <div id="log"><Experience /></div>
        <div id="about"><About /></div>
        <div id="contact"><Contact /></div>
      </main>
      <Footer />
    </>
  );
}
