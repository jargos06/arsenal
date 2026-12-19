import type { ReactElement } from 'react';
import { bladePath, Engraving, Grip, jaggedBladePath, Pommel, shade, type RenderProps, type SvgIds } from './utils';
import type { WeaponColors, WeaponCustomization } from '../../types';

function BladeBody({ d, c, cu, ids, engravingY }: { d: string; c: WeaponColors; cu: WeaponCustomization; ids: SvgIds; engravingY?: [number, number] }) {
  return (
    <g>
      <path d={d} fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
      {cu.texture !== 'lisse' && <path d={d} fill={`url(#${ids.texture})`} opacity="0.35" />}
      {engravingY && <Engraving type={cu.engraving} color={c.accent} y0={engravingY[0]} y1={engravingY[1]} />}
      {cu.glow && (
        <>
          <path d={d} fill="none" stroke={c.glow} strokeWidth="5" opacity="0.55" filter={`url(#${ids.glow})`} />
          <path d={d} fill="none" stroke={shade(c.glow, 80)} strokeWidth="1.1" opacity="0.9" />
        </>
      )}
    </g>
  );
}

function CrossGuard({ c, ids, y, wide = 46 }: { c: WeaponColors; ids: SvgIds; y: number; wide?: number }) {
  return (
    <g>
      <rect x={200 - wide} y={y} width={wide * 2} height="12" rx="5" fill={`url(#${ids.accent})`} stroke={shade(c.accent, -50)} strokeWidth="1.2" />
      <circle cx={200 - wide} cy={y + 6} r="5" fill={c.accent} />
      <circle cx={200 + wide} cy={y + 6} r="5" fill={c.accent} />
    </g>
  );
}

function SwordRenderer({ c, cu, ids, variant }: RenderProps & { variant: string }): ReactElement {
  const baseCurve = ['curved', 'katana', 'xiphos', 'khopesh'].includes(variant) ? 0.35 : 0;
  const curve = Math.min(1, cu.curve + baseCurve);

  if (variant === 'double') {
    return (
      <g>
        <BladeBody d={bladePath(58, 168, 15, curve)} c={c} cu={cu} ids={ids} engravingY={[75, 155]} />
        <BladeBody d={bladePath(342, 232, 15, -curve)} c={c} cu={cu} ids={ids} engravingY={[250, 330]} />
        <Grip c={c} cu={cu} ids={ids} y={172} height={56} />
        <circle cx="200" cy="200" r="6" fill={c.accent} />
      </g>
    );
  }

  let tipY = 62;
  let guardY = 258;
  let w = 16;
  if (variant === 'short') { tipY = 132; w = 14; }
  if (variant === 'gladius') { tipY = 140; w = 22; }
  if (variant === 'legendary') { tipY = 52; w = 20; }

  const d = variant === 'demon' ? jaggedBladePath(tipY, guardY, w) : bladePath(tipY, guardY, w, curve);

  return (
    <g>
      <BladeBody d={d} c={c} cu={cu} ids={ids} engravingY={[tipY + 25, guardY - 18]} />
      {variant === 'cyber' && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={200 - w + 2} y1={tipY + 40 + i * 38} x2={200 + w - 2} y2={tipY + 40 + i * 38} stroke={c.secondary} strokeWidth="3" />
          ))}
          <line x1={200 + w * 0.65} y1={tipY + 22} x2={200 + w * 0.65} y2={guardY - 6} stroke={c.glow} strokeWidth="2.5" filter={`url(#${ids.glow})`} />
        </g>
      )}
      {variant === 'robot' && (
        <g fill={c.secondary} stroke={shade(c.secondary, 50)} strokeWidth="1">
          {[0, 1, 2].map((i) => <circle key={i} cx="200" cy={tipY + 55 + i * 45} r="5" />)}
        </g>
      )}
      {variant === 'katana' ? (
        <g>
          <circle cx="200" cy={guardY + 6} r="26" fill={`url(#${ids.accent})`} stroke={shade(c.accent, -50)} strokeWidth="1.5" />
          <circle cx="200" cy={guardY + 6} r="15" fill={c.secondary} />
        </g>
      ) : variant === 'legendary' ? (
        <path d={`M150 ${guardY + 6} Q200 ${guardY - 22} 250 ${guardY + 6} Q200 ${guardY + 30} 150 ${guardY + 6} Z`} fill={`url(#${ids.accent})`} stroke={shade(c.accent, -50)} strokeWidth="1.5" />
      ) : variant === 'demon' ? (
        <path d={`M160 ${guardY} L180 ${guardY - 18} L200 ${guardY} L220 ${guardY - 18} L240 ${guardY} L240 ${guardY + 12} L160 ${guardY + 12} Z`} fill={c.accent} stroke={shade(c.accent, -50)} strokeWidth="1.2" />
      ) : variant !== 'cyber' && variant !== 'robot' ? (
        <CrossGuard c={c} ids={ids} y={guardY} wide={variant === 'gladius' ? 36 : 46} />
      ) : (
        <rect x="176" y={guardY} width="48" height="12" rx="4" fill={c.secondary} />
      )}
      <Grip c={c} cu={cu} ids={ids} y={guardY + 14} height={44} />
      <Pommel c={c} y={guardY + 74} />
    </g>
  );
}

function AxeRenderer({ c, cu, ids, variant }: RenderProps & { variant: string }): ReactElement {
  const rightHead =
    variant === 'massive'
      ? 'M207 68 L288 84 L288 168 L207 178 Z'
      : variant === 'nordic'
        ? 'M207 78 Q282 88 280 148 Q272 186 240 192 Q256 158 207 148 Z'
        : 'M207 78 Q288 94 284 158 Q246 176 207 156 Z';
  const mirror = (
    <g transform="translate(400 0) scale(-1 1)">
      <BladeBody d={rightHead} c={c} cu={cu} ids={ids} />
    </g>
  );
  return (
    <g>
      <rect x="192" y="70" width="16" height="272" rx="5" fill={`url(#${ids.grip})`} stroke={shade(c.secondary, -40)} strokeWidth="1.5" />
      <BladeBody d={rightHead} c={c} cu={cu} ids={ids} engravingY={variant === 'massive' ? [90, 160] : undefined} />
      {(variant === 'double' || variant === 'massive') && mirror}
      {variant === 'war' && <rect x="178" y="96" width="29" height="52" rx="4" fill={c.secondary} />}
      <rect x="186" y="150" width="28" height="10" rx="3" fill={c.accent} />
      <Pommel c={c} y={346} />
    </g>
  );
}

function PolearmRenderer({ c, cu, ids, variant }: RenderProps & { variant: string }): ReactElement {
  return (
    <g>
      <rect x="194" y="70" width="12" height="272" rx="4" fill={`url(#${ids.grip})`} stroke={shade(c.secondary, -40)} strokeWidth="1.2" />
      {variant === 'lance' && (
        <>
          <BladeBody d="M200 42 L213 100 L187 100 Z" c={c} cu={cu} ids={ids} />
          <rect x="186" y="100" width="28" height="8" rx="3" fill={c.accent} />
        </>
      )}
      {variant === 'pique' && (
        <>
          <BladeBody d="M200 38 L209 108 L200 132 L191 108 Z" c={c} cu={cu} ids={ids} />
          <rect x="188" y="130" width="24" height="7" rx="3" fill={c.accent} />
        </>
      )}
      {variant === 'hallebarde' && (
        <>
          <BladeBody d="M200 42 L211 92 L189 92 Z" c={c} cu={cu} ids={ids} />
          <BladeBody d="M207 100 Q272 110 264 162 Q236 170 207 156 Z" c={c} cu={cu} ids={ids} engravingY={[115, 150]} />
          <path d="M193 112 Q160 122 166 150 Q180 140 193 142 Z" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.2" />
        </>
      )}
      {variant === 'trident' && (
        <>
          <BladeBody d="M200 42 L208 104 L192 104 Z" c={c} cu={cu} ids={ids} />
          <path d="M194 118 Q168 104 170 66 L177 66 Q177 96 194 106 Z" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.2" />
          <path d="M206 118 Q232 104 230 66 L223 66 Q223 96 206 106 Z" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.2" />
          <rect x="166" y="112" width="68" height="9" rx="4" fill={c.accent} />
        </>
      )}
      <rect x="188" y="150" width="24" height="8" rx="3" fill={c.accent} />
      <Pommel c={c} y={346} />
    </g>
  );
}

function BluntRenderer({ c, cu, ids, variant }: RenderProps & { variant: string }): ReactElement {
  if (variant === 'gourdin') {
    return (
      <g>
        <path d="M186 340 L182 122 Q200 92 218 122 L214 340 Z" fill={`url(#${ids.grip})`} stroke={shade(c.secondary, -40)} strokeWidth="1.5" />
        <path d="M186 340 L182 122 Q200 92 218 122 L214 340 Z" fill={`url(#${ids.texture})`} opacity="0.35" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={i % 2 === 0 ? 190 : 210} cy={140 + i * 45} r="4" fill={c.accent} />
        ))}
        <Engraving type={cu.engraving} color={c.accent} y0={150} y1={300} />
      </g>
    );
  }
  if (variant === 'masse') {
    const spikes = Array.from({ length: 8 }, (_, i) => {
      const angle = (i * Math.PI) / 4;
      const x1 = 200 + Math.cos(angle) * 28;
      const y1 = 100 + Math.sin(angle) * 28;
      const x2 = 200 + Math.cos(angle) * 44;
      const y2 = 100 + Math.sin(angle) * 44;
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={shade(c.primary, -40)} strokeWidth="6" strokeLinecap="round" />;
    });
    return (
      <g>
        <rect x="193" y="120" width="14" height="222" rx="5" fill={`url(#${ids.grip})`} stroke={shade(c.secondary, -40)} strokeWidth="1.5" />
        {spikes}
        <circle cx="200" cy="100" r="30" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
        <circle cx="200" cy="100" r="30" fill={`url(#${ids.texture})`} opacity="0.35" />
        <circle cx="200" cy="100" r="10" fill={c.accent} />
        <Pommel c={c} y={346} />
      </g>
    );
  }
  return (
    <g>
      <rect x="193" y="110" width="14" height="232" rx="5" fill={`url(#${ids.grip})`} stroke={shade(c.secondary, -40)} strokeWidth="1.5" />
      <rect x="138" y="66" width="124" height="48" rx="7" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
      <rect x="138" y="66" width="124" height="48" rx="7" fill={`url(#${ids.texture})`} opacity="0.35" />
      <rect x="150" y="66" width="10" height="48" fill={c.accent} opacity="0.8" />
      <rect x="240" y="66" width="10" height="48" fill={c.accent} opacity="0.8" />
      <Engraving type={cu.engraving} color={c.accent} y0={80} y1={100} cx={200} />
      <Pommel c={c} y={346} />
    </g>
  );
}

function BowRenderer({ c, cu, ids, variant }: RenderProps & { variant: string }): ReactElement {
  if (variant === 'arc') {
    return (
      <g>
        <path d="M150 58 Q312 200 150 342" fill="none" stroke={`url(#${ids.grip})`} strokeWidth="11" strokeLinecap="round" />
        <path d="M150 58 Q312 200 150 342" fill="none" stroke={c.accent} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <line x1="150" y1="58" x2="150" y2="342" stroke="#e5e7eb" strokeWidth="1.6" />
        <rect x="140" y="182" width="20" height="36" rx="6" fill={c.secondary} />
        <line x1="150" y1="200" x2="268" y2="200" stroke={c.primary} strokeWidth="4" />
        <path d="M268 200 L252 192 L252 208 Z" fill={c.accent} />
        <path d="M150 200 L136 190 M150 200 L136 210" stroke={c.accent} strokeWidth="3" />
        {cu.glow && <line x1="150" y1="58" x2="150" y2="342" stroke={c.glow} strokeWidth="3" filter={`url(#${ids.glow})`} />}
      </g>
    );
  }
  if (variant === 'arbalète') {
    return (
      <g>
        <rect x="126" y="190" width="164" height="18" rx="5" fill={`url(#${ids.grip})`} stroke={shade(c.secondary, -40)} strokeWidth="1.5" />
        <path d="M272 146 Q306 200 272 254" fill="none" stroke={c.primary} strokeWidth="9" strokeLinecap="round" />
        <path d="M272 146 L222 200 L272 254" fill="none" stroke="#e5e7eb" strokeWidth="1.6" />
        <path d="M126 190 L98 200 L126 208 Z" fill={c.secondary} />
        <path d="M160 208 L160 244 L182 244 L182 208" fill={c.secondary} />
        <rect x="176" y="192" width="14" height="14" rx="3" fill={c.accent} />
        <line x1="222" y1="200" x2="296" y2="200" stroke={c.primary} strokeWidth="4" />
        <path d="M296 200 L282 193 L282 207 Z" fill={c.accent} />
      </g>
    );
  }
  return (
    <g>
      <rect x="118" y="178" width="172" height="44" rx="22" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={152 + i * 42} cy="200" rx="6" ry="26" fill="none" stroke={c.accent} strokeWidth="3" />
      ))}
      <circle cx="296" cy="200" r="12" fill={c.glow} opacity="0.85" filter={`url(#${ids.glow})`} />
      <circle cx="296" cy="200" r="6" fill={shade(c.glow, 80)} />
      <rect x="132" y="222" width="18" height="30" rx="5" fill={c.secondary} />
    </g>
  );
}

function GunRenderer({ c, cu, ids, variant }: RenderProps & { variant: string }): ReactElement {
  const glowStrip = cu.glow || variant.startsWith('cyber') || variant.startsWith('future') || variant.startsWith('alien');
  if (variant === 'pistolet' || variant === 'cyber-pistolet') {
    return (
      <g>
        <rect x="168" y="172" width="96" height="24" rx="5" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
        <rect x="264" y="178" width="14" height="12" rx="2" fill={c.secondary} />
        <path d="M182 196 L216 196 L206 252 L176 252 Z" fill={`url(#${ids.grip})`} stroke={shade(c.secondary, -40)} strokeWidth="1.5" />
        <path d="M220 196 Q236 196 236 214 Q236 226 222 226" fill="none" stroke={c.secondary} strokeWidth="5" />
        {glowStrip && <line x1="176" y1="184" x2="256" y2="184" stroke={c.glow} strokeWidth="3" filter={`url(#${ids.glow})`} />}
        <circle cx="200" cy="184" r="4" fill={c.accent} />
      </g>
    );
  }
  if (variant === 'mitrailleuse') {
    return (
      <g>
        <rect x="146" y="168" width="96" height="56" rx="10" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1="242" y1={178 + i * 12} x2="302" y2={178 + i * 12} stroke={shade(c.primary, -20)} strokeWidth="6" strokeLinecap="round" />
        ))}
        <rect x="158" y="224" width="44" height="32" rx="4" fill={c.accent} stroke={shade(c.accent, -50)} strokeWidth="1.2" />
        <rect x="150" y="224" width="16" height="34" rx="5" fill={c.secondary} />
        {glowStrip && <line x1="156" y1="180" x2="230" y2="180" stroke={c.glow} strokeWidth="3" filter={`url(#${ids.glow})`} />}
      </g>
    );
  }
  if (variant === 'experimental' || variant === 'alien-biomecanique') {
    return (
      <g>
        <ellipse cx="196" cy="200" rx="72" ry="32" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
        <ellipse cx="196" cy="200" rx="72" ry="32" fill={`url(#${ids.texture})`} opacity="0.35" />
        <path d="M150 176 Q120 140 156 128 Q180 120 184 150" fill="none" stroke={c.accent} strokeWidth="6" strokeLinecap="round" />
        <path d="M238 214 Q280 250 296 224" fill="none" stroke={c.accent} strokeWidth="6" strokeLinecap="round" />
        <circle cx="288" cy="164" r="16" fill={c.glow} opacity="0.85" filter={`url(#${ids.glow})`} />
        <circle cx="288" cy="164" r="7" fill={shade(c.glow, 80)} />
        <circle cx="170" cy="200" r="10" fill={c.secondary} />
        <circle cx="210" cy="200" r="6" fill={c.accent} />
        <rect x="150" y="228" width="18" height="26" rx="6" fill={c.secondary} />
      </g>
    );
  }
  if (variant === 'future-militaire' || variant === 'future-spatiale') {
    return (
      <g>
        <path d="M126 182 L258 172 L296 196 L258 220 L126 218 Z" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
        <path d="M150 182 L236 176 L236 190 L150 196 Z" fill={c.secondary} opacity="0.8" />
        <rect x="140" y="218" width="18" height="32" rx="5" fill={c.secondary} />
        <path d="M176 220 L200 220 L192 254 L172 254 Z" fill={`url(#${ids.grip})`} />
        {variant === 'future-spatiale' && <ellipse cx="288" cy="196" rx="8" ry="18" fill="none" stroke={c.accent} strokeWidth="3" />}
        <line x1="140" y1="200" x2="270" y2="192" stroke={c.glow} strokeWidth="3" filter={glowStrip ? `url(#${ids.glow})` : undefined} opacity={glowStrip ? 1 : 0.4} />
        <circle cx="160" cy="188" r="4" fill={c.accent} />
      </g>
    );
  }
  return (
    <g>
      <path d="M126 180 L100 192 L100 214 L126 206 Z" fill={c.secondary} />
      <rect x="126" y="180" width="154" height="28" rx="5" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
      <rect x="280" y="188" width="26" height="10" rx="2" fill={c.secondary} />
      <rect x="188" y="208" width="22" height="38" rx="4" fill={c.secondary} transform="rotate(8 199 208)" />
      <rect x="178" y="164" width="54" height="12" rx="4" fill={c.accent} />
      <path d="M148 208 L148 244 L170 244 L170 208" fill={`url(#${ids.grip})`} stroke={shade(c.secondary, -40)} strokeWidth="1.2" />
      {glowStrip && <line x1="136" y1="192" x2="270" y2="192" stroke={c.glow} strokeWidth="3" filter={`url(#${ids.glow})`} />}
      <Engraving type={cu.engraving} color={c.accent} y0={186} y1={202} cx={236} />
    </g>
  );
}

function EnergyRenderer({ c, cu, ids, variant }: RenderProps & { variant: string }): ReactElement {
  if (variant === 'plasma') {
    return (
      <g>
        <rect x="132" y="184" width="112" height="26" rx="8" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
        <rect x="140" y="210" width="18" height="30" rx="5" fill={c.secondary} />
        {[0, 1].map((i) => (
          <ellipse key={i} cx="272" cy="197" rx={26 + i * 10} ry={30 + i * 10} fill="none" stroke={c.accent} strokeWidth="2.5" opacity={0.8 - i * 0.3} transform={`rotate(${-20 + i * 40} 272 197)`} />
        ))}
        <circle cx="272" cy="197" r="18" fill={c.glow} opacity="0.9" filter={`url(#${ids.glow})`} />
        <circle cx="272" cy="197" r="8" fill={shade(c.glow, 90)} />
      </g>
    );
  }
  if (variant === 'electromagnetique') {
    return (
      <g>
        <line x1="132" y1="182" x2="300" y2="182" stroke={shade(c.primary, -10)} strokeWidth="7" strokeLinecap="round" />
        <line x1="132" y1="212" x2="300" y2="212" stroke={shade(c.primary, -10)} strokeWidth="7" strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={150 + i * 34} y="176" width="10" height="42" rx="3" fill={c.accent} opacity="0.85" />
        ))}
        <path d="M252 182 L262 192 L252 202 L262 212" fill="none" stroke={c.glow} strokeWidth="3.5" filter={`url(#${ids.glow})`} />
        <rect x="126" y="222" width="18" height="26" rx="5" fill={c.secondary} />
      </g>
    );
  }
  if (variant === 'alien-technologique') {
    return (
      <g>
        <circle cx="200" cy="200" r="24" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
        <circle cx="200" cy="200" r="10" fill={c.glow} filter={`url(#${ids.glow})`} />
        <ellipse cx="200" cy="200" rx="66" ry="20" fill="none" stroke={c.accent} strokeWidth="3" transform="rotate(-18 200 200)" />
        <ellipse cx="200" cy="200" rx="52" ry="14" fill="none" stroke={c.accent} strokeWidth="2.5" transform="rotate(32 200 200)" opacity="0.8" />
        <ellipse cx="200" cy="200" rx="80" ry="26" fill="none" stroke={c.glow} strokeWidth="1.5" opacity="0.5" />
        <circle cx="262" cy="180" r="5" fill={c.accent} />
        <circle cx="150" cy="222" r="4" fill={c.glow} />
      </g>
    );
  }
  return (
    <g>
      <rect x="132" y="184" width="134" height="26" rx="8" fill={`url(#${ids.metal})`} stroke={shade(c.primary, -70)} strokeWidth="1.5" />
      <rect x="140" y="210" width="18" height="30" rx="5" fill={c.secondary} />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={270 + i * 12} cy="197" rx="4" ry="17" fill="none" stroke={c.accent} strokeWidth="2.5" />
      ))}
      <line x1="300" y1="197" x2="326" y2="197" stroke={c.glow} strokeWidth="5" filter={`url(#${ids.glow})`} strokeLinecap="round" />
      <line x1="300" y1="197" x2="326" y2="197" stroke={shade(c.glow, 90)} strokeWidth="1.8" strokeLinecap="round" />
      <Engraving type={cu.engraving} color={c.accent} y0={190} y1={204} cx={180} />
    </g>
  );
}

function StaffRenderer({ c, ids, variant }: RenderProps & { variant: string }): ReactElement {
  if (variant === 'baguette') {
    return (
      <g>
        <rect x="197" y="140" width="6" height="200" rx="3" fill={`url(#${ids.grip})`} />
        <path d="M200 66 L208 92 L234 92 L213 108 L221 134 L200 118 L179 134 L187 108 L166 92 L192 92 Z" fill={`url(#${ids.accent})`} stroke={shade(c.accent, -50)} strokeWidth="1.2" />
        <circle cx="200" cy="100" r="26" fill={c.glow} opacity="0.4" filter={`url(#${ids.glow})`} />
        <circle cx="152" cy="70" r="3" fill={c.glow} />
        <circle cx="248" cy="120" r="3" fill={c.glow} />
        <circle cx="236" cy="58" r="2" fill={c.accent} />
      </g>
    );
  }
  return (
    <g>
      <rect x="194" y="120" width="12" height="220" rx="5" fill={`url(#${ids.grip})`} stroke={shade(c.secondary, -40)} strokeWidth="1.2" />
      <circle cx="200" cy="88" r="24" fill={`url(#${ids.accent})`} stroke={shade(c.accent, -50)} strokeWidth="1.5" />
      <circle cx="200" cy="88" r="24" fill={c.glow} opacity="0.35" filter={`url(#${ids.glow})`} />
      <circle cx="192" cy="80" r="7" fill={shade(c.accent, 70)} opacity="0.9" />
      <ellipse cx="200" cy="88" rx="38" ry="11" fill="none" stroke={c.accent} strokeWidth="2.5" transform="rotate(-18 200 88)" />
      <circle cx="160" cy="76" r="4" fill={c.glow} />
      <rect x="186" y="150" width="28" height="8" rx="3" fill={c.accent} />
      <Pommel c={c} y={346} />
    </g>
  );
}

function AlienRenderer({ c, cu, ids }: RenderProps): ReactElement {
  const d = bladePath(70, 262, 20, 0.5);
  return (
    <g>
      <BladeBody d={d} c={c} cu={cu} ids={ids} engravingY={[100, 240]} />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={176 - i * 1.5} cy={110 + i * 32} r="5" fill={c.accent} opacity="0.9" />
      ))}
      <path d="M200 90 Q214 170 200 250" fill="none" stroke={c.glow} strokeWidth="2.5" opacity="0.8" filter={`url(#${ids.glow})`} />
      <CrossGuard c={c} ids={ids} y={262} wide={38} />
      <Grip c={c} cu={cu} ids={ids} y={276} height={44} />
      <Pommel c={c} y={336} />
    </g>
  );
}

export function renderArchetype(archetype: string, props: RenderProps): ReactElement {
  switch (archetype) {
    case 'sword-long': return <SwordRenderer {...props} variant="long" />;
    case 'sword-short': return <SwordRenderer {...props} variant="short" />;
    case 'sword-double': return <SwordRenderer {...props} variant="double" />;
    case 'sword-curved': return <SwordRenderer {...props} variant="curved" />;
    case 'sword-legendary': return <SwordRenderer {...props} variant="legendary" />;
    case 'gladius': return <SwordRenderer {...props} variant="gladius" />;
    case 'xiphos': return <SwordRenderer {...props} variant="xiphos" />;
    case 'khopesh': return <SwordRenderer {...props} variant="curved" />;
    case 'katana': return <SwordRenderer {...props} variant="katana" />;
    case 'lame-demoniaque': return <SwordRenderer {...props} variant="demon" />;
    case 'cyber-lame': return <SwordRenderer {...props} variant="cyber" />;
    case 'future-robotique': return <SwordRenderer {...props} variant="robot" />;
    case 'axe-war': return <AxeRenderer {...props} variant="war" />;
    case 'axe-double': return <AxeRenderer {...props} variant="double" />;
    case 'axe-massive': return <AxeRenderer {...props} variant="massive" />;
    case 'axe-nordic': return <AxeRenderer {...props} variant="nordic" />;
    case 'lance': return <PolearmRenderer {...props} variant="lance" />;
    case 'hallebarde': return <PolearmRenderer {...props} variant="hallebarde" />;
    case 'pique': return <PolearmRenderer {...props} variant="pique" />;
    case 'trident': return <PolearmRenderer {...props} variant="trident" />;
    case 'marteau':
    case 'marteau-antique': return <BluntRenderer {...props} variant="marteau" />;
    case 'masse': return <BluntRenderer {...props} variant="masse" />;
    case 'gourdin': return <BluntRenderer {...props} variant="gourdin" />;
    case 'arc': return <BowRenderer {...props} variant="arc" />;
    case 'arbalète': return <BowRenderer {...props} variant="arbalète" />;
    case 'lanceur': return <BowRenderer {...props} variant="lanceur" />;
    case 'pistolet': return <GunRenderer {...props} variant="pistolet" />;
    case 'cyber-pistolet': return <GunRenderer {...props} variant="cyber-pistolet" />;
    case 'fusil': return <GunRenderer {...props} variant="fusil" />;
    case 'cyber-fusil': return <GunRenderer {...props} variant="cyber-fusil" />;
    case 'mitrailleuse': return <GunRenderer {...props} variant="mitrailleuse" />;
    case 'experimental': return <GunRenderer {...props} variant="experimental" />;
    case 'alien-biomecanique': return <GunRenderer {...props} variant="alien-biomecanique" />;
    case 'future-militaire': return <GunRenderer {...props} variant="future-militaire" />;
    case 'future-spatiale': return <GunRenderer {...props} variant="future-spatiale" />;
    case 'laser': return <EnergyRenderer {...props} variant="laser" />;
    case 'plasma': return <EnergyRenderer {...props} variant="plasma" />;
    case 'electromagnetique': return <EnergyRenderer {...props} variant="electromagnetique" />;
    case 'alien-technologique': return <EnergyRenderer {...props} variant="alien-technologique" />;
    case 'baton-magique': return <StaffRenderer {...props} variant="baton" />;
    case 'baguette': return <StaffRenderer {...props} variant="baguette" />;
    case 'alien-organique': return <AlienRenderer {...props} />;
    default: return <SwordRenderer {...props} variant="long" />;
  }
}
