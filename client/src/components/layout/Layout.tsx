import { Sidebar } from "./Sidebar";
import generatedImage from '@assets/generated_images/dark_technical_grid_background_with_glowing_nodes.png';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 selection:text-primary">
      {/* Background with overlay */}
      <div className="fixed inset-0 z-[-1] opacity-20 pointer-events-none">
        <img src={generatedImage} className="w-full h-full object-cover" alt="background" />
      </div>
      <div className="fixed inset-0 z-[-1] bg-background/90 pointer-events-none grid-bg"></div>
      
      <Sidebar />
      
      <main className="md:ml-64 p-8 min-h-screen animate-in fade-in duration-500">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
