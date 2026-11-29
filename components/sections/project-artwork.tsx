export function ProjectArtwork({ accent, index }: { accent: string; index: number }) {
  return (
    <div className={`project-art art-${accent}`} aria-hidden="true">
      <div className="art-window">
        <div className="art-toolbar"><span className="art-dots"><i/><i/><i/></span><span className="art-label">{index === 0 ? "MEDIA / ANALYSIS" : index === 1 ? "CONTROL ROOM" : "STUDIO / PREVIEW"}</span><span className="art-window-action">↗</span></div>
        <div className="art-content"><div className="art-copy"><span className="art-kicker">PROJECT / 0{index + 1}</span><strong>{index === 0 ? <>Does this image<br/>feel real?</> : index === 1 ? <>One clear view<br/>of every record.</> : <>Ideas, shaped<br/>into a page.</>}</strong><span className="art-subline">{index === 0 ? "Computer vision · image signal" : index === 1 ? "People · records · activity" : "A flexible layout system"}</span></div><div className="art-orbit"><span/><span/><span/></div></div>
        <div className="art-status"><span><i/>SYSTEM READY</span><span>01 — 06</span></div>
      </div>
      <span className="art-index">0{index + 1}</span>
    </div>
  );
}
