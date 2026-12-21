import motion from "./HeroMotion.module.css";

// Decorative, conceptual technical artwork. No invented telemetry or product screenshots.
export type HomeArtKind = "vision" | "identity" | "knowledge" | "agents" | "edge" | "models" | "product" | "research";

const nodes = [[72,78],[120,42],[185,28],[250,47],[305,88],[288,158],[224,194],[142,185],[67,149]];

export function HeroArtwork() {
  return <>
    <input className={motion.pause} type="checkbox" aria-label="Pause network animation" />
    <svg className="premium-hero-art" viewBox="0 0 480 480" fill="none" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="premium-hero-halo"><stop stopColor="var(--brand-orange, #f77a00)" stopOpacity=".2"/><stop offset="1" stopColor="var(--brand-orange, #f77a00)" stopOpacity="0"/></radialGradient>
      <linearGradient id="premium-hero-trace" x1="0" y1="0" x2="1" y2="1"><stop stopColor="var(--art-accent, #ff9a3d)"/><stop offset="1" stopColor="#a64d16" stopOpacity=".12"/></linearGradient>
    </defs>
    <circle className={motion.core} cx="240" cy="240" r="235" fill="url(#premium-hero-halo)"/>
    <g stroke="var(--art-accent, #ff9a3d)" strokeOpacity=".18">
      {[80,116,154,191,222].map(r=><circle key={r} cx="240" cy="240" r={r} strokeDasharray={r===154?"3 8":undefined}/>)}
      {[0,45,90,135].map(angle=><path key={angle} d="M16 240H464" transform={"rotate("+angle+" 240 240)"} />)}
    </g>
    <g className={motion.inner} stroke="var(--art-accent, #ff9a3d)">
      <circle cx="240" cy="240" r="154" pathLength="100" strokeDasharray="7 18" strokeOpacity=".65" />
      {[0, 90, 180, 270].map(angle => <circle key={angle} transform={`rotate(${angle} 240 240)`} cx="394" cy="240" r="3" fill="var(--art-accent, #ff9a3d)" />)}
    </g>
    <g transform="translate(52 124)" stroke="url(#premium-hero-trace)">
      {nodes.map(([x, y], i) => {
        const delay = { animationDelay: `-${(i * 1.6).toFixed(1)}s` };
        const line = `M${x} ${y}L188 116`;
        return <g key={i} className={motion.node}>
          <circle cx={x} cy={y} r="23" fill="transparent" stroke="none" />
          <path d={line} strokeWidth="1.1" />
          <g stroke="var(--art-accent, #ff9a3d)">
            <path className={motion.signal} style={delay} d={line} pathLength="100" strokeDasharray="10 110" strokeWidth="2.6" strokeLinecap="round" />
            <circle className={motion.pulse} style={delay} cx={x} cy={y} r="11" />
            <circle cx={x} cy={y} r="11" strokeOpacity=".38" />
            <circle cx={x} cy={y} r="7" fill="var(--art-accent, #ff9a3d)" fillOpacity=".18" stroke="none" />
            <circle cx={x} cy={y} r="3.5" fill="var(--art-accent, #ff9a3d)" />
          </g>
        </g>;
      })}
      <path d="M72 78L120 42 185 28 250 47 305 88 288 158 224 194 142 185 67 149Z" strokeOpacity=".55"/>
    </g>
    <g className={motion.orbit} stroke="var(--art-accent, #ff9a3d)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M240 49a191 191 0 0 1 166 96M240 431a191 191 0 0 1-166-96" />
      <circle cx="406" cy="145" r="4" fill="var(--art-accent, #ff9a3d)"/><circle cx="74" cy="335" r="4" fill="var(--art-accent, #ff9a3d)"/>
    </g>
    <g transform="translate(240 240)">
      <path d="M0-64 56-32 56 32 0 64-56 32-56-32Z" fill="var(--art-fill, #101319)" stroke="var(--art-accent, #ff9a3d)" strokeWidth="1.5"/>
      <path d="M0-44 38-22 38 22 0 44-38 22-38-22Z" stroke="var(--art-accent, #ff9a3d)" strokeOpacity=".55"/>
      <path d="M-25-20 0-8 25-20 18 9 0 26-18 9Z M0-8V26" stroke="var(--art-accent, #ff9a3d)" strokeWidth="2" strokeLinejoin="round"/>
    </g>
    </svg>
  </>;
}

export default function HomeTechnicalArt({ kind }: { kind: HomeArtKind }) {
  return <svg className="premium-technical-art" viewBox="0 0 360 200" fill="none" aria-hidden="true" focusable="false">
    <g stroke="currentColor" strokeOpacity=".12">{[40,80,120,160].map(y=><path key={y} d={"M16 "+y+"H344"}/>)}{[60,120,180,240,300].map(x=><path key={x} d={"M"+x+" 16V184"}/>)}</g>
    <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
      {kind==="vision" && <>
        <rect x="48" y="32" width="264" height="136" rx="6" strokeOpacity=".55"/>
        <path d="M48 66V32H82M278 32H312V66M48 134V168H82M278 168H312V134" strokeWidth="2"/>
        <path d="M66 144L130 84 180 120 228 57 292 144" strokeOpacity=".65"/>
        <rect x="112" y="67" width="43" height="43" rx="2"/><rect x="208" y="42" width="48" height="43" rx="2"/>
        <path d="M48 100H312" strokeDasharray="3 6" strokeOpacity=".4"/>
        <circle cx="180" cy="100" r="14"/><path d="M173 100H187M180 93V107"/>
      </>}
      {kind==="identity" && <>
        {[20,32,44,56].map(r=><path key={r} d={"M"+(180-r)+" 130V96a"+r+" "+r+" 0 0 1 "+(r*2)+" 0v"+(r===20?12:30)} strokeOpacity={.45+r/110}/>)}
        <path d="M100 56V32H124M236 32H260V56M100 144V168H124M236 168H260V144" strokeWidth="2"/>
        <path d="M158 138l16 16 36-39" strokeWidth="2.5"/>
      </>}
      {kind==="knowledge" && <>
        {[0,1,2].map(i=><g key={i}><rect x="40" y={32+i*46} width="86" height="34" rx="5"/><path d={"M54 "+(45+i*46)+"H109M54 "+(53+i*46)+"H87"} strokeOpacity=".5"/><path d={"M126 "+(49+i*46)+"H150L170 100"} strokeOpacity=".7"/></g>)}
        <path d="M170 100l22-22 22 22-22 22Z"/><path d="M214 100H244"/><rect x="244" y="73" width="74" height="54" rx="7"/><path d="M258 89H302M258 99H291M258 109H297" strokeOpacity=".65"/>
      </>}
      {kind==="agents" && <>
        {[[180,100],[70,52],[290,52],[70,148],[290,148]].map(([x,y],i)=><g key={i}><path d={"M180 100L"+x+" "+y} strokeDasharray={i?"4 5":undefined} strokeOpacity=".65"/><rect x={x-20} y={y-15} width="40" height="30" rx="5" fill="var(--art-fill, #101319)"/><circle cx={x} cy={y} r={i?4:7} fill="currentColor" fillOpacity=".3"/></g>)}
        <circle cx="180" cy="100" r="42" strokeOpacity=".3"/>
      </>}
      {kind==="edge" && <>
        <rect x="140" y="60" width="80" height="80" rx="6"/><rect x="155" y="75" width="50" height="50" rx="3" strokeOpacity=".5"/>
        {[0,1,2,3].map(i=><g key={i}><path d={"M"+(150+i*20)+" 45V60M"+(150+i*20)+" 140V155M125 "+(70+i*20)+"H140M220 "+(70+i*20)+"H235"}/></g>)}
        <path d="M48 70H100L125 95M48 130H100L125 105M235 95L260 70H312M235 105L260 130H312" strokeOpacity=".65"/>
        {[70,130].map(y=><g key={y}><circle cx="48" cy={y} r="7"/><circle cx="312" cy={y} r="7"/></g>)}
      </>}
      {kind==="models" && <>
        {[0,1,2,3].map(i=><g key={i}>{[0,1,2].map(j=><path key={j} d={"M60 "+(40+i*40)+"L180 "+(55+j*45)+" 300 "+(60+j*40)} strokeOpacity=".2"/>)}<circle cx="60" cy={40+i*40} r="6" fill="var(--art-fill, #101319)"/></g>)}
        {[0,1,2].map(j=><g key={j}><circle cx="180" cy={55+j*45} r="8" fill="var(--art-fill, #101319)"/><circle cx="300" cy={60+j*40} r="6" fill="var(--art-fill, #101319)"/></g>)}
      </>}
      {kind==="product" && <>
        <rect x="45" y="36" width="205" height="128" rx="8"/><path d="M45 57H250M65 77H155M65 91H130M65 114H150M65 129H121" strokeOpacity=".55"/>
        <rect x="176" y="75" width="55" height="64" rx="4" strokeOpacity=".5"/>
        <rect x="244" y="57" width="66" height="119" rx="10" fill="var(--art-fill, #101319)"/><path d="M258 83H296M258 96H288M258 116H296M267 160H287" strokeOpacity=".65"/>
      </>}
      {kind==="research" && <>
        <path d="M60 152H308M74 152V42" strokeOpacity=".55"/><path d="M84 135L120 111 155 120 190 77 226 87 280 46" strokeDasharray="5 5"/>
        {[[84,135],[120,111],[155,120],[190,77],[226,87],[280,46]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="var(--art-fill, #101319)"/>)}
        <rect x="158" y="54" width="98" height="76" rx="5" strokeOpacity=".5"/><path d="M205 54V130M158 92H256" strokeOpacity=".3"/>
      </>}
    </g>
  </svg>;
}
