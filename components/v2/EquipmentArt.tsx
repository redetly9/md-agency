/** Собственные иллюстрации по типам оборудования — для карточек без фотографий. */
const A = { fill: 'currentColor', fillOpacity: 0.16 };
const N = { fill: 'none' };
const D = { fill: 'currentColor', stroke: 'none' };

const ART: Record<string, JSX.Element> = {
  uzi: (<>
    <rect x="150" y="26" width="100" height="64" rx="7" /><rect x="158" y="34" width="84" height="48" rx="3" {...A} />
    <path d="M200 40 l-26 36 q26 10 52 0 z" {...A} /><path d="M184 62 q16 6 32 0 M179 70 q21 8 42 0" {...N} />
    <rect x="195" y="90" width="10" height="20" /><rect x="138" y="110" width="124" height="34" rx="7" />
    <path d="M152 122 h48 M152 132 h48" {...N} /><circle cx="226" cy="127" r="8" {...A} /><circle cx="248" cy="127" r="4" {...D} />
    <rect x="184" y="144" width="32" height="40" /><rect x="148" y="184" width="104" height="12" rx="6" />
    <circle cx="160" cy="204" r="7" /><circle cx="240" cy="204" r="7" />
    <path d="M262 124 q44 -2 40 42" {...N} /><rect x="292" y="166" width="18" height="32" rx="7" {...A} />
  </>),
  dent: (<>
    <rect x="128" y="140" width="96" height="18" rx="9" {...A} />
    <rect x="216" y="56" width="18" height="100" rx="9" transform="rotate(24 225 150)" {...A} />
    <rect x="256" y="42" width="30" height="14" rx="7" transform="rotate(24 271 49)" />
    <rect x="70" y="142" width="66" height="14" rx="7" transform="rotate(-14 136 149)" {...A} />
    <rect x="166" y="158" width="20" height="30" /><rect x="128" y="188" width="96" height="12" rx="6" />
    <path d="M318 200 V46 q0 -14 -14 -14 h-40" {...N} /><ellipse cx="252" cy="34" rx="18" ry="9" {...A} />
    <path d="M318 112 h-34" {...N} /><rect x="244" y="108" width="42" height="8" rx="4" /><path d="M300 200 h36" {...N} />
  </>),
  autoclave: (<>
    <rect x="112" y="52" width="176" height="128" rx="12" /><circle cx="176" cy="116" r="46" /><circle cx="176" cy="116" r="32" {...A} />
    <path d="M176 84 v-14 M150 136 l-12 8 M202 136 l12 8" {...N} /><circle cx="176" cy="116" r="6" {...D} />
    <rect x="240" y="70" width="34" height="18" rx="3" {...A} /><circle cx="248" cy="108" r="6" /><circle cx="266" cy="108" r="6" />
    <circle cx="257" cy="142" r="13" /><path d="M257 142 l6 -8" {...N} />
    <rect x="128" y="180" width="24" height="10" rx="3" /><rect x="248" y="180" width="24" height="10" rx="3" />
  </>),
  oven: (<>
    <rect x="122" y="30" width="156" height="162" rx="9" /><rect x="134" y="42" width="96" height="124" rx="6" {...A} />
    <path d="M142 66 h80 M142 90 h80 M142 114 h80 M142 138 h80" {...N} /><path d="M238 56 v96" strokeWidth="6" {...N} />
    <rect x="248" y="46" width="20" height="14" rx="2" {...A} /><circle cx="258" cy="88" r="9" /><path d="M258 88 v-6" {...N} />
    <circle cx="258" cy="116" r="4" {...D} /><circle cx="258" cy="134" r="4" {...D} />
    <path d="M134 178 h132" {...N} /><rect x="134" y="192" width="12" height="12" /><rect x="254" y="192" width="12" height="12" />
  </>),
  mixer: (<>
    <rect x="234" y="44" width="52" height="138" rx="9" /><rect x="140" y="44" width="110" height="32" rx="9" />
    <circle cx="260" cy="110" r="9" {...A} /><circle cx="260" cy="138" r="4" {...D} />
    <path d="M124 112 h104 v38 q0 24 -24 24 h-56 q-24 0 -24 -24 z" {...A} /><path d="M118 112 h116" {...N} />
    <path d="M178 76 v30 q-14 9 0 18 q14 9 0 18 q-10 7 -2 14" strokeWidth="5" {...N} />
    <rect x="112" y="182" width="184" height="12" rx="6" />
  </>),
  ice: (<>
    <rect x="136" y="28" width="128" height="166" rx="9" /><path d="M150 42 h100 M150 52 h100" {...N} />
    <rect x="148" y="64" width="104" height="42" rx="4" /><path d="M236 76 v18" strokeWidth="5" {...N} />
    <path d="M148 120 h104 v62 h-104 z" {...A} />
    <rect x="160" y="150" width="20" height="20" rx="3" transform="rotate(-12 170 160)" /><rect x="188" y="140" width="20" height="20" rx="3" transform="rotate(14 198 150)" />
    <rect x="214" y="154" width="20" height="20" rx="3" transform="rotate(-6 224 164)" /><rect x="182" y="162" width="18" height="18" rx="3" transform="rotate(8 191 171)" />
    <rect x="148" y="194" width="14" height="10" /><rect x="238" y="194" width="14" height="10" />
  </>),
  laser: (<>
    <rect x="150" y="26" width="100" height="56" rx="7" transform="rotate(-6 200 54)" /><rect x="159" y="35" width="82" height="38" rx="3" transform="rotate(-6 200 54)" {...A} />
    <rect x="158" y="82" width="84" height="106" rx="12" /><path d="M172 104 h56 M172 118 h56" {...N} /><circle cx="200" cy="150" r="12" {...A} />
    <circle cx="176" cy="198" r="8" /><circle cx="224" cy="198" r="8" />
    <path d="M242 112 q54 -14 52 34" {...N} /><rect x="282" y="146" width="24" height="38" rx="7" {...A} /><rect x="287" y="184" width="14" height="10" rx="2" />
    <path d="M294 200 v10 M284 198 l-6 8 M304 198 l6 8" {...N} />
  </>),
  hifu: (<>
    <rect x="160" y="30" width="80" height="54" rx="7" /><rect x="168" y="38" width="64" height="38" rx="3" {...A} /><rect x="194" y="84" width="12" height="12" />
    <rect x="126" y="96" width="148" height="84" rx="12" /><path d="M142 114 h116 M142 126 h70" {...N} /><circle cx="232" cy="152" r="12" {...A} /><path d="M232 152 l6 -7" {...N} /><circle cx="150" cy="152" r="4" {...D} /><circle cx="168" cy="152" r="4" {...D} /><circle cx="186" cy="152" r="4" />
    <path d="M126 122 q-38 0 -36 36" {...N} /><rect x="78" y="158" width="24" height="36" rx="8" {...A} /><circle cx="90" cy="198" r="7" />
    <path d="M274 122 q38 0 36 36" {...N} /><rect x="298" y="158" width="24" height="36" rx="8" {...A} /><circle cx="310" cy="198" r="7" />
    <rect x="140" y="180" width="18" height="10" rx="3" /><rect x="242" y="180" width="18" height="10" rx="3" />
  </>),
  melt: (<>
    <rect x="86" y="84" width="120" height="98" rx="9" /><rect x="100" y="98" width="52" height="22" rx="3" {...A} /><circle cx="178" cy="110" r="11" /><path d="M178 110 l5 -7" {...N} />
    <path d="M100 138 h92 M100 152 h92 M100 166 h92" {...N} />
    <path d="M246 78 h64 l-8 96 h-48 z" {...A} /><ellipse cx="278" cy="78" rx="32" ry="8" {...D} />
    <path d="M238 102 q40 14 80 0 M240 122 q38 14 76 0 M242 142 q36 14 72 0 M244 162 q34 14 68 0" {...N} />
    <path d="M206 120 q20 0 32 -14 M206 150 q22 0 38 14" {...N} /><path d="M268 58 q-6 -10 4 -18 M288 60 q-6 -12 6 -22" {...N} />
    <rect x="76" y="182" width="252" height="12" rx="6" />
  </>),
  lathe: (<>
    <rect x="62" y="148" width="276" height="18" rx="4" {...A} /><rect x="74" y="84" width="66" height="64" rx="7" />
    <circle cx="96" cy="106" r="7" /><path d="M86 128 h34" {...N} />
    <circle cx="154" cy="116" r="20" /><path d="M154 96 v40 M134 116 h40" {...N} /><rect x="174" y="109" width="84" height="14" rx="2" {...A} />
    <rect x="274" y="100" width="44" height="48" rx="5" /><path d="M274 116 h-16" {...N} /><circle cx="330" cy="116" r="9" />
    <rect x="192" y="134" width="46" height="14" rx="3" /><rect x="204" y="124" width="14" height="10" {...D} />
    <rect x="82" y="166" width="34" height="34" /><rect x="284" y="166" width="34" height="34" /><path d="M116 190 h168" {...N} />
  </>),
  fiber: (<>
    <rect x="70" y="150" width="260" height="16" rx="4" /><rect x="96" y="140" width="208" height="10" rx="2" {...A} />
    <rect x="80" y="62" width="240" height="20" rx="5" /><rect x="84" y="82" width="12" height="68" /><rect x="304" y="82" width="12" height="68" />
    <rect x="184" y="50" width="32" height="56" rx="5" {...A} /><path d="M192 106 h16 l-8 12 z" {...D} />
    <path d="M200 120 v20" strokeDasharray="4 5" {...N} /><path d="M188 138 l-10 -8 M212 138 l10 -8 M184 146 h-12 M216 146 h12" {...N} />
    <path d="M120 145 h44 M236 145 h44" {...N} />
    <rect x="86" y="166" width="16" height="34" /><rect x="298" y="166" width="16" height="34" /><path d="M102 186 h196" {...N} />
  </>),
  pump: (<>
    <rect x="72" y="92" width="118" height="66" rx="12" /><path d="M96 92 v66 M114 92 v66 M132 92 v66 M150 92 v66 M168 92 v66" {...N} />
    <rect x="190" y="110" width="22" height="30" /><circle cx="258" cy="125" r="44" {...A} /><circle cx="258" cy="125" r="15" /><circle cx="258" cy="125" r="4" {...D} />
    <rect x="246" y="52" width="24" height="32" /><rect x="238" y="44" width="40" height="10" rx="3" />
    <rect x="300" y="110" width="14" height="30" /><rect x="314" y="102" width="10" height="46" rx="3" />
    <rect x="62" y="170" width="270" height="12" rx="4" /><path d="M100 158 v12 M160 158 v12 M240 166 v4 M276 166 v4" {...N} />
  </>),
  flow: (<>
    <rect x="72" y="118" width="256" height="40" rx="4" {...A} /><rect x="60" y="104" width="16" height="68" rx="4" /><rect x="324" y="104" width="16" height="68" rx="4" />
    <path d="M110 138 h56 m-10 -8 l10 8 l-10 8 M234 138 h56 m-10 -8 l10 8 l-10 8" {...N} />
    <rect x="190" y="94" width="20" height="24" /><circle cx="200" cy="62" r="36" /><rect x="178" y="50" width="44" height="22" rx="3" {...A} />
    <path d="M186 61 h28" {...N} /><circle cx="188" cy="84" r="3" {...D} /><circle cx="200" cy="86" r="3" {...D} /><circle cx="212" cy="84" r="3" {...D} />
  </>),
  smt: (<>
    <rect x="84" y="122" width="232" height="62" rx="9" /><rect x="96" y="40" width="208" height="82" rx="9" />
    <rect x="108" y="52" width="134" height="60" rx="4" {...A} /><rect x="140" y="92" width="70" height="12" rx="2" /><path d="M150 98 h8 M166 98 h8 M182 98 h8 M198 98 h4" {...N} />
    <path d="M112 62 h126" {...N} /><rect x="166" y="60" width="20" height="20" rx="3" /><path d="M176 80 v10" {...N} />
    <rect x="254" y="54" width="38" height="28" rx="3" {...A} /><circle cx="262" cy="98" r="4" {...D} /><circle cx="278" cy="98" r="4" {...D} />
    <rect x="296" y="14" width="10" height="26" rx="3" {...A} /><path d="M296 23 h10 M296 31 h10" {...N} />
    <path d="M100 140 h200 M100 166 h60" {...N} /><rect x="100" y="184" width="18" height="12" /><rect x="282" y="184" width="18" height="12" />
  </>),
  bga: (<>
    <rect x="96" y="152" width="208" height="36" rx="7" /><rect x="110" y="162" width="46" height="16" rx="2" {...A} /><circle cx="180" cy="170" r="7" /><circle cx="204" cy="170" r="7" /><circle cx="228" cy="170" r="7" />
    <rect x="272" y="40" width="18" height="112" /><rect x="176" y="46" width="114" height="16" rx="4" /><rect x="170" y="62" width="44" height="30" rx="5" {...A} />
    <path d="M180 98 v14 M192 98 v14 M204 98 v14" strokeDasharray="3 5" {...N} />
    <rect x="124" y="124" width="136" height="10" rx="2" {...A} /><rect x="182" y="116" width="20" height="8" {...D} />
    <path d="M136 129 h30 M218 129 h30" {...N} /><rect x="146" y="138" width="92" height="14" rx="3" />
    <path d="M112 134 v18 M272 134 v18" {...N} />
  </>),
  scope: (<>
    <rect x="86" y="52" width="228" height="122" rx="12" /><rect x="100" y="66" width="128" height="94" rx="5" {...A} />
    <path d="M132 66 v94 M164 66 v94 M196 66 v94 M100 113 h128" strokeWidth="1" {...N} />
    <path d="M106 113 q10 -44 20 0 t20 0 t20 0 t20 0 t20 0 t16 0" {...N} />
    <circle cx="256" cy="86" r="11" /><circle cx="290" cy="86" r="11" /><path d="M256 86 v-7 M290 86 l5 -5" {...N} />
    <circle cx="256" cy="120" r="7" /><circle cx="290" cy="120" r="7" />
    <circle cx="248" cy="150" r="5" {...D} /><circle cx="270" cy="150" r="5" {...D} /><circle cx="292" cy="150" r="5" {...D} />
    <rect x="106" y="174" width="20" height="10" rx="3" /><rect x="274" y="174" width="20" height="10" rx="3" />
  </>),
  gnss: (<>
    <path d="M174 34 q26 -20 52 0 M158 18 q42 -30 84 0" {...N} />
    <path d="M156 78 q44 -40 88 0 v16 q0 10 -10 10 h-68 q-10 0 -10 -10 z" {...A} /><path d="M156 82 h88" {...N} />
    <circle cx="186" cy="94" r="3" {...D} /><circle cx="200" cy="94" r="3" {...D} /><circle cx="214" cy="94" r="3" {...D} />
    <path d="M200 104 v96" strokeWidth="6" {...N} /><path d="M200 140 h24" {...N} />
    <rect x="224" y="118" width="40" height="62" rx="6" /><rect x="230" y="125" width="28" height="30" rx="2" {...A} /><path d="M234 164 h20 M234 171 h20" {...N} />
    <path d="M150 202 h100" {...N} /><path d="M192 200 l8 10 l8 -10" {...N} />
  </>),
  pack: (<>
    <path d="M128 22 h104 l-26 44 h-52 z" {...A} /><rect x="120" y="66" width="120" height="118" rx="7" />
    <rect x="170" y="66" width="20" height="24" /><rect x="156" y="96" width="48" height="60" rx="4" {...A} /><path d="M156 104 h48 M156 148 h48" {...N} />
    <path d="M132 124 h24 M204 124 h24" strokeWidth="5" {...N} /><path d="M180 162 v12" strokeDasharray="3 4" {...N} />
    <rect x="252" y="74" width="44" height="34" rx="5" /><rect x="259" y="81" width="30" height="12" rx="2" {...A} /><circle cx="266" cy="100" r="2.5" {...D} /><circle cx="280" cy="100" r="2.5" {...D} /><path d="M240 90 h12" {...N} />
    <rect x="232" y="176" width="110" height="10" rx="5" /><circle cx="242" cy="181" r="2" {...D} /><circle cx="332" cy="181" r="2" {...D} />
    <rect x="270" y="158" width="26" height="18" rx="3" {...A} /><rect x="306" y="158" width="26" height="18" rx="3" {...A} />
    <rect x="130" y="184" width="14" height="16" /><rect x="216" y="184" width="14" height="16" /><path d="M256 186 v14 M322 186 v14" {...N} />
  </>),
  comp: (<>
    <rect x="150" y="42" width="150" height="140" rx="10" /><path d="M225 42 v140" {...N} />
    <path d="M164 62 h48 M164 74 h48 M164 86 h48 M164 98 h48 M164 110 h48" {...N} />
    <rect x="240" y="58" width="44" height="30" rx="3" {...A} /><circle cx="250" cy="104" r="5" {...D} /><circle cx="270" cy="104" r="5" /><path d="M240 136 v20" strokeWidth="5" {...N} />
    <rect x="72" y="70" width="52" height="112" rx="26" {...A} /><circle cx="98" cy="98" r="11" /><path d="M98 98 l5 -6" {...N} /><path d="M98 70 v-12 h52" {...N} />
    <path d="M124 150 h26" {...N} /><rect x="160" y="182" width="20" height="12" /><rect x="270" y="182" width="20" height="12" /><path d="M82 182 v12 M114 182 v12" {...N} />
  </>),
};

export const hasArt = (type?: string) => !!type && type in ART;

export default function EquipmentArt({ type, className = '' }: { type: string; className?: string }) {
  const art = ART[type];
  if (!art) return null;
  return (
    <svg viewBox="0 0 400 225" role="img" aria-label="Иллюстрация оборудования" className={`w-full h-full text-brand ${className}`}>
      <rect width="400" height="225" fill="currentColor" fillOpacity="0.07" />
      <ellipse cx="200" cy="206" rx="150" ry="8" fill="currentColor" fillOpacity="0.1" />
      <g fill="#fff" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{art}</g>
    </svg>
  );
}
