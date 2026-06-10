import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TempoDisplay } from "@/components/TempoDisplay";
import { HeadingDisplay } from "@/components/HeadingDisplay";
import { NyanLoader } from "@/components/NyanLoader";
import { IntroCounter } from "@/components/IntroCounter";
import { ReactionHUD } from "@/components/ReactionHUD";
import { HeroSection } from "@/components/HeroSection";
import { WebGLBackground } from "@/components/WebGLBackground";
import { AboutSection } from "@/components/AboutSection";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <WebGLBackground />

      <Header visible={true} />

      <TempoDisplay />
      <HeadingDisplay />

      <main className="l-main">
        <div className="l-wrapper">
          <NyanLoader />
          <IntroCounter />
          <ReactionHUD />

          <HeroSection />

          <AboutSection />
        </div>
      </main>

      <Footer />
    </>
  );
}
