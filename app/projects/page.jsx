import Link from 'next/link';
import Header from '../../components/Header';
import Projects from '../../components/Projects';
import Footer from '../../components/Footer';
import projects from '../../data/projects';

export const metadata = {
  title: 'All Projects · Charl Eduard Narvaez',
  description: 'Every project built by Charl Eduard Narvaez, full-stack developer.',
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="page-main">
        <div className="container">
          <Link href="/#work" className="text-link text-link--muted back-link">
            ← cd ..
          </Link>
        </div>

        <Projects
          items={projects}
          index="~"
          label="all-projects"
          title="Everything I've built"
          description="Client platforms, company websites, and side projects, all in one place."
        />
      </main>
      <Footer />
    </>
  );
}
