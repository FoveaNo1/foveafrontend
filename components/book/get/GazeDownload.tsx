import { GAZE_DMG_URL, GAZE_REQUIREMENTS, gazeReady } from "../../../lib/download";

// Fovea Gaze's download (Dec 15), in two places that read the one address in lib/download.ts: its own page
// (/download/gaze) and an entry above Fovea's download on /download, set as an app is on /download/beta. Until the
// address is filled in, the line is the earlier site's "Download coming soon", greyed as a disabled line of type is
// on these pages; it is not a link, so nothing is counted. Filled in, it is a plain link to the DMG.

type ActionProps = { url: string; track: string; small?: boolean; describedBy: string };

export function GazeAction({ url, track, small = false, describedBy }: ActionProps) {
  const size = small ? " small" : "";
  return gazeReady(url) ? (
    <a className={`act-line${size} down`} href={url.trim()} data-download={track} aria-describedby={describedBy}>
      Download Fovea Gaze <span className="ar" aria-hidden="true">↓</span>
    </a>
  ) : (
    <button className={`act-line${size}`} type="button" disabled aria-describedby={describedBy}>Download coming soon</button>
  );
}

const LINE = "A blue ring on your screen that follows where you look.";

/** /download/gaze */
export default function GazeDownload({ url = GAZE_DMG_URL }: { url?: string }) {
  return (
    <main className="text-page acct">
      <h1 className="rise">Fovea Gaze</h1>
      <p className="rise" style={{ ["--i" as string]: 1 }}>{LINE}</p>
      <div className="gp-act rise" style={{ ["--i" as string]: 2 }}>
        <GazeAction url={url} track="gaze-page" describedBy="gz-req" />
        <span className="req" id="gz-req">{GAZE_REQUIREMENTS}</span>
      </div>
    </main>
  );
}

/** Above Fovea's download on /download. */
export function GazeEntry({ url = GAZE_DMG_URL }: { url?: string }) {
  return (
    <section className="acct gp-more" aria-label="Fovea Gaze">
      <ul className="acct-apps" role="list">
        <li>
          <p className="acct-label">Eye tracking</p>
          <h2>Fovea Gaze</h2>
          <p>{LINE}</p>
          <p className="acct-go"><GazeAction url={url} track="gaze-download-page" small describedBy="gz-more-req" /></p>
          <p className="req" id="gz-more-req">{GAZE_REQUIREMENTS}</p>
        </li>
      </ul>
    </section>
  );
}
