import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AppSuiteCards } from './components/AppSuiteCards';
import { InteractiveShowcase } from './components/InteractiveShowcase';
import { IntegrationsStrip } from './components/IntegrationsStrip';
import { ScreenshotGallery } from './components/ScreenshotGallery';
import { FeatureBento } from './components/FeatureBento';
import { LatestUpdates } from './components/LatestUpdates';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { useGitHubReleases } from './hooks/useGitHubReleases';

export function App() {
  const { releases } = useGitHubReleases();

  return (
    <div className="bg-oled-grid min-h-screen overflow-x-clip bg-[#060708] text-[#f5f5f7]">
      <Navbar />
      <main>
        <Hero releases={releases} />
        <AppSuiteCards releases={releases} />
        <InteractiveShowcase />
        <IntegrationsStrip />
        <ScreenshotGallery />
        <FeatureBento />
        <LatestUpdates />
        <DownloadSection releases={releases} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
