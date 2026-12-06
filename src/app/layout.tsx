import type { Metadata } from 'next';
import '../styles/globals.css';
import { ThemeProvider } from '@/components/shell/ThemeProvider';
import { WallpaperBackdrop } from '@/components/shell/WallpaperBackdrop';
import { Taskbar } from '@/components/shell/Taskbar';
import { LeftSocialRail } from '@/components/shell/LeftSocialRail';
import { RightNavRail } from '@/components/shell/RightNavRail';
import { BottomDock } from '@/components/shell/BottomDock';
import { PageTransition } from '@/components/shell/PageTransition';
import { BootGate } from '@/components/boot/BootGate';
import { PaletteProvider } from '@/components/search/providers/PaletteProvider';
import { WorkspaceOverlayManager } from '@/components/workspaces/WorkspaceOverlayManager';

export const metadata: Metadata = {
  title: 'Subhash R — SubhashOS',
  description:
    'Interactive Hyprland-inspired portfolio of Subhash R — AI Engineer, Full-Stack Builder, and IEEE Researcher based in Chennai, India.',
  keywords: ['AI Engineer', 'Full Stack', 'Portfolio', 'Machine Learning', 'Next.js', 'Subhash R'],
  authors: [{ name: 'Subhash R' }],
  openGraph: {
    title: 'Subhash R — SubhashOS',
    description: 'AI Engineer | Full-Stack Builder | Published IEEE Researcher',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="overflow-hidden bg-[var(--os-base)] text-[var(--os-text)] transition-colors duration-300">
        <ThemeProvider>
          <WallpaperBackdrop />
          <BootGate>
            <PaletteProvider>
              <Taskbar />

              <main
                className="fixed inset-0 flex flex-col overflow-hidden"
                style={{
                  paddingTop: 'calc(4.0rem + var(--sat, 0px))',
                  paddingBottom: 'calc(1.2rem + var(--sab, 0px))',
                }}
              >
                <PageTransition>{children}</PageTransition>
              </main>

              <LeftSocialRail />
              <RightNavRail />
              <BottomDock />
              <WorkspaceOverlayManager />
            </PaletteProvider>
          </BootGate>
        </ThemeProvider>
      </body>
    </html>
  );
}
