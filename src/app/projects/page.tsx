import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TempoDisplay } from "@/components/TempoDisplay";
import { WebGLBackground } from "@/components/WebGLBackground";
import { ProjectsSection } from "@/components/ProjectsSection";

export default function ProjectsPage() {
  return (
    <>
      <WebGLBackground />
      <Header visible={true} currentPath="/projects" />
      <TempoDisplay />

      <main className="l-main">
        <div className="l-wrapper">
          <ProjectsSection />
        </div>
      </main>

      <Footer />
    </>
  );
}
