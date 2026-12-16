import type { Metadata } from "next";
import GazeDownload from "../../../../components/book/get/GazeDownload";
import SiteFoot from "../../../../components/book/SiteFoot";
import TopBar from "../../../../components/book/TopBar";
import { GAZE_DMG_URL, gazeReady } from "../../../../lib/download";

// Fovea Gaze's download (Dec 15), not linked from other pages yet and not in the sitemap. Kept out of search
// results while it only says "coming soon".
export const metadata: Metadata = {
  title: "Download Fovea Gaze for Mac",
  description: "Fovea Gaze: a blue ring on your screen that follows where you look. For Macs with Apple silicon.",
  alternates: { canonical: "/download/gaze" },
  ...(gazeReady(GAZE_DMG_URL) ? {} : { robots: { index: false, follow: false } }),
};

export default function GazeDownloadPage() {
  return (
    <>
      <TopBar />
      <GazeDownload />
      <SiteFoot />
    </>
  );
}
