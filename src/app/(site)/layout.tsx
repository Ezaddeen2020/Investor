import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { ProjectMain, ProjectProvider } from "@/store/ProjectStore";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProjectProvider>
      <TopBar />
      <Header />
      <ProjectMain>{children}</ProjectMain>
      <Footer />
    </ProjectProvider>
  );
}
