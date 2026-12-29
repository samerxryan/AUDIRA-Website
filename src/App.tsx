/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DeveloperSection } from './components/DeveloperSection';
import { DownloadSection } from './components/DownloadSection';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Screenshots } from './components/Screenshots';

export default function App() {
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'started' | 'placeholder'>('idle');

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f5f7]">
      <Navbar onDownloadStatus={setDownloadStatus} />
      <main>
        <Hero onDownloadStatus={setDownloadStatus} />
        <Features />
        <Screenshots />
        <DownloadSection
          externalStatus={downloadStatus}
          onStatusChange={setDownloadStatus}
        />
        <DeveloperSection />
      </main>
      <Footer />
    </div>
  );
}
