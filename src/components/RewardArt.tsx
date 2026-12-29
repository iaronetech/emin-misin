import React, { useId } from 'react';
import Svg, { Circle, Defs, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import type { RewardPack } from '../domain/rewardPacks';
import { Vertical, Glints, Sun, Birds, type SceneProps } from './RewardScenery';
import { Blossom, Forest, Harbor, Dunes, Cappadocia } from './RewardLandscapes';
import { Neon, Lavender, Reef, Alpine } from './RewardHorizons';

const scenes = {
  lagoon: Lagoon, sunset: Sunset, aurora: Aurora,
  blossom: Blossom, forest: Forest, harbor: Harbor,
  dunes: Dunes, neon: Neon, lavender: Lavender,
  reef: Reef, alpine: Alpine, cappadocia: Cappadocia,
} satisfies Record<RewardPack, React.ComponentType<SceneProps>>;

// Keep the focal point in the middle 200 units so the same poster works as a square swatch.
export const RewardArt = React.memo(function RewardArt({ pack }: { pack: RewardPack }) {
  const id = 'reward' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const Scene = scenes[pack];
  return (
    <Svg width="100%" height="100%" viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice">
      <Scene id={id} />
    </Svg>
  );
});

const palmCrown = 'M0 0 C-24 -20 -55 -14 -64 8 L-52 2 L-54 7 L-42 0 L-44 5 L-30 -1 L-31 2 Q-18 -3 0 0 M0 0 Q-47 -5 -46 34 L-38 24 L-39 30 L-32 20 L-31 24 L-20 12 L-20 16 Q-13 6 0 0 M0 0 Q-31 9 -16 43 L-13 29 L-10 35 L-9 23 L-7 26 Q-7 9 0 0 M0 0 C-8 -25 -30 -33 -44 -26 L-30 -22 L-35 -20 L-23 -18 L-26 -16 Q-12 -12 0 0 M0 0 Q-4 -32 32 -35 L21 -28 L26 -27 L13 -20 L17 -19 Q6 -10 0 0 M0 0 Q37 -31 60 3 L47 -3 L50 2 L37 -3 L38 0 L27 -3 L29 0 Q15 -4 0 0 M0 0 Q45 -9 43 32 L36 22 L35 27 L29 17 L29 21 L21 12 L20 16 Q13 6 0 0 M0 0 Q29 3 14 38 L12 26 L10 30 L8 18 L6 23 Q6 9 0 0';

function Palm({ transform, fill }: { transform: string; fill: string }) {
  return (
    <G transform={transform} fill={fill}>
      <Path d="M-55 125 Q-16 77 -2 -1 L2 -1 Q-8 74 -43 125Z" />
      <Path d={palmCrown} />
      <Circle cx={0} cy={0} r={4} />
    </G>
  );
}

function Lagoon({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'sky'} colors={['#29BBD6', '#7EE4DE', '#FFF2BC']} />
        <Vertical id={id + 'water'} colors={['#02A4B7', '#37DDCE', '#7CF3CF']} />
        <Vertical id={id + 'cliffs'} colors={['#30AD86', '#047574', '#005267']} />
      </Defs>
      <Rect width={600} height={123} fill={`url(#${id}sky)`} />
      <Sun id={id} x={335} y={59} radius={27} />
      <Path fill="#FFFEDE" opacity={0.9} d="M40 61Q69 54 87 55Q91 40 110 44Q127 8 152 38Q169 32 178 48Q201 42 216 55L269 60ZM385 43L414 39Q419 28 431 31Q448 0 470 28Q492 18 499 38L553 43ZM245 79L269 75Q277 66 287 73L311 79Z" />
      <Path fill="#EDFADB" opacity={0.8} d="M122 66L233 65L208 69ZM353 50L439 48L425 52ZM374 67L500 66L424 70Z" />
      <Birds transform="translate(240 39)" fill="#07637C" />

      {/* Receding limestone cliffs and forested coves. */}
      <Path fill="#57BFB0" d="M103 121L161 84L206 96L238 82L249 85L262 102L280 105L297 120ZM328 121L361 107L370 100L377 91L387 89L405 101L430 95L462 121Z" />
      <Path fill="#178F8E" d="M0 30L86 36L145 93L168 78L197 73L219 89L222 102L254 111L273 122H0ZM368 122L404 95L417 66L431 57L453 62L462 77L467 89L492 95L517 67L600 27V122Z" />
      <Path fill="#82D796" d="M417 66L431 57L453 62L437 63L424 84L425 94L400 109L407 92ZM197 73L219 89L222 102L254 111L230 109L214 102L210 94L199 90Z" />
      <Rect y={119} width={600} height={81} fill={`url(#${id}water)`} />
      <Path fill={`url(#${id}cliffs)`} d="M0 11Q55 14 73 51L97 44L103 47L113 45L128 56L136 77L163 86L171 99L182 98Q198 93 213 109Q232 107 243 121L254 125H0ZM386 124Q391 116 407 115Q418 102 438 103Q447 93 457 99L478 77L502 72L523 49L537 52L562 37L600 55V124Z" />
      <Path fill="#086679" opacity={0.56} d="M0 125H254L220 129L237 131L173 135L192 138L78 145H0ZM386 124H600V150L457 139L485 136L418 132L446 130Z" />
      <Path fill="#C6FFE3" d="M115 125H257L245 127H177ZM379 124H537L421 126ZM199 140H269L225 142ZM389 147H497L451 150ZM149 190L245 185L211 190ZM361 178L420 176L411 179Z" />
      <Glints x={338} y={120} />

      {/* A cream sail, red gunwale and broken reflection. */}
      <Path fill="#017985" opacity={0.55} d="M256 149H319L305 152H267ZM271 155H309L297 158H284L268 161L285 157Z" />
      <Path fill="#FFF5BE" opacity={0.65} d="M268 154H290V158ZM292 156H307L294 162L310 161L294 166L293 171L289 166L275 165L289 162L282 160L292 159Z" />
      <Path stroke="#095D68" strokeWidth={1.6} d="M292 94V145" />
      <Path fill="#FFFEEC" d="M290 95Q266 112 264 139L290 136ZM295 103V136L312 140Z" />
      <Path fill="#FFC77B" d="M290 95Q277 116 275 138L264 139Q266 112 290 95M292 95L305 98L292 101Z" />
      <Path fill="#063F56" d="M260 141H317L308 149H270Z" />
      <Path fill="#FC6B46" d="M260 141H317L313 145H265Z" />

      {/* Curving beach and palms frame the bay. */}
      <Path fill="#CCFFF0" d="M0 134Q286 130 227 145C199 153 108 161 226 200H0Z" />
      <Path fill="#FFD289" d="M0 134Q279 130 216 143C138 158 119 166 203 200H0Z" />
      <Path fill="#FFF0B0" d="M82 137Q165 132 226 139Q163 141 114 163L156 144Z" />
      <Palm transform="translate(492 83) scale(-0.61 0.59)" fill="#03555A" />
      <Palm transform="translate(519 59) scale(0.74)" fill="#004251" />
      <Palm transform="translate(75 69) scale(-0.9 0.82)" fill="#075C58" />
      <Palm transform="translate(166 50) rotate(10) scale(1.04)" fill="#053F45" />
      <Path fill="#117C60" d="M0 142Q65 124 97 151Q109 137 121 151Q137 144 153 158L120 161L162 179L76 197H0ZM600 131Q547 123 517 147Q492 135 454 165L512 152L442 200H600Z" />
      <Path fill="#003844" d="M0 91Q38 98 52 162Q53 126 79 117Q81 146 62 169Q93 144 130 157Q103 161 85 178Q154 155 207 200H0ZM600 82Q553 96 529 166Q521 131 487 116Q488 149 513 172Q482 141 441 147Q478 164 491 184Q440 166 406 200H600Z" />
      <Path fill="#02A67A" d="M1 151Q48 145 77 194Q42 162 1 151M94 200Q105 179 154 180Q111 190 107 200M538 194Q546 153 591 135Q554 162 538 194M448 182Q496 175 512 200H500Q484 187 448 182" />
    </>
  );
}

function Cypresses({ transform, fill }: { transform: string; fill: string }) {
  return (
    <Path transform={transform} fill={fill}
      d="M-2 0Q-13 -4 0 -56Q13 -9 2 0L2 7H-2ZM11 4Q4 -1 14 -34Q24 0 15 4V8H11ZM-15 2Q-23 -2 -13 -25Q-7 -4 -12 2V6H-15Z" />
  );
}

function Sunset({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'sky'} colors={['#E8676C', '#FF9B63', '#FFDB8C']} />
        <Vertical id={id + 'sea'} colors={['#F57B62', '#FFB86C', '#F27C66']} />
        <Vertical id={id + 'hills'} colors={['#DF6444', '#A63E43']} />
      </Defs>
      <Rect width={600} height={130} fill={`url(#${id}sky)`} />
      <Sun id={id} x={276} y={81} radius={43} />
      <Path fill="#FFE8AC" opacity={0.76} d="M36 45Q92 41 107 36Q140 36 177 47L220 49H45ZM103 58L168 55L193 59ZM378 35L423 32Q459 14 481 28L496 29L524 36ZM355 41H439L402 44ZM194 80L248 78L271 81ZM302 66H348L324 68Z" />
      <Birds transform="translate(328 36) scale(0.86)" fill="#9E3942" />

      {/* Soft headlands across the bay. */}
      <Path fill="#F58D5C" d="M0 69L89 51Q160 102 189 86Q222 76 251 96L274 102Q304 90 331 95L369 77L390 76L414 67L432 75Q500 43 600 62V122H0Z" />
      <Path fill="#D65D50" d="M0 21Q37 24 89 69L120 67L139 78L161 79Q187 97 212 99L249 116H0ZM289 116L351 100L378 97L425 73L451 77L503 53L525 56L600 19V117Z" />
      <Rect y={115} width={600} height={85} fill={`url(#${id}sea)`} />
      <Path fill="#FFE698" opacity={0.52} d="M231 115H315L268 119H296L289 125L235 125L263 122L220 121ZM230 134H319L280 137H248ZM202 150H278L236 153ZM191 162H284L206 166Z" />
      <Glints x={275} y={116} />
      <Path fill="#AC434B" d="M0 69Q41 62 91 78L126 96L148 100L179 117L205 119L218 126H0ZM321 123L381 111L406 96L455 87L481 73L535 70L600 51V124Z" />
      <Path fill="#78304A" d="M0 61Q65 62 122 112Q163 115 187 137L0 140ZM381 124Q435 102 459 98Q501 91 520 79L600 59V125Z" />

      {/* Village, tiled roofs and a sunlit bell tower. */}
      <Cypresses transform="translate(388 120) scale(0.82)" fill="#662949" />
      <Cypresses transform="translate(325 128) scale(0.45)" fill="#7E3045" />
      <Path fill="#FFDEA0" d="M323 117L333 110H350V125H323ZM346 118V91H358V127H346ZM367 105L375 99L382 105V123H367Z" />
      <Path fill="#BD4740" d="M352 92H358V120H352ZM375 100L382 105V121H375ZM333 112H344V124H333Z" />
      <Path fill="#873048" d="M344 92Q346 83 352 82Q358 84 360 92ZM320 117L331 109H343L350 115H333L330 112ZM364 106L373 98H383L392 105H376L373 102ZM350 102H347V98A1.5 1.5 0 0 1 350 98Z" />
      <Path fill="#FFF1BE" d="M335 128V112L346 104L356 112V126ZM358 126V115L369 108L375 115V125Z" />
      <Path fill="#ED8656" d="M346 106L354 113V126H366V111ZM369 109L375 115V124H381V114Z" />
      <Path fill="#8C3040" d="M331 113L346 102H357L369 112H355L346 106ZM357 116L368 108H379L386 115H374L368 111ZM342 126V119A3 3 0 0 1 348 119V126ZM328 118H331V122H328ZM364 117H367V121H364Z" />
      <Path fill="#FFBC68" d="M197 175Q261 141 323 124Q356 116 391 118L442 122V200H197Z" />
      <Path fill={`url(#${id}hills)`} d="M181 200Q230 160 317 130Q358 116 405 122Q471 96 514 112L600 151V200Z" />
      <Path fill="#F5914A" d="M356 124Q392 132 331 143C270 154 300 165 345 167C424 171 409 187 378 200H318C383 186 380 179 330 174C248 166 278 147 327 141Q379 133 356 124" />
      <Path fill="#FFE28D" d="M356 124C409 134 296 144 303 154C313 165 460 150 406 200H369C454 150 276 179 296 151C305 140 403 133 356 124" />
      <Path fill="#9A3745" d="M351 152Q404 121 459 113L498 113Q441 119 351 152M408 157Q484 121 543 124Q500 125 408 157M255 175Q211 176 185 200H239Z" />

      {/* Dark foreground trees and terraced slopes. */}
      <Cypresses transform="translate(453 151) scale(1.3)" fill="#61223F" />
      <Cypresses transform="translate(516 152) scale(-1.84 1.84)" fill="#5C2545" />
      <Path fill="#77273F" d="M358 200Q408 151 502 133Q556 113 600 123V200Z" />
      <Path fill="#B03B3B" d="M385 200Q431 158 523 143Q442 167 402 200M424 200Q474 161 561 146Q492 167 445 200M475 200Q525 167 600 159V164Q545 175 504 200" />
      <Cypresses transform="translate(185 161) scale(-0.97 0.97)" fill="#572442" />
      <Cypresses transform="translate(132 153) scale(1.69)" fill="#441C3B" />
      <Path fill="#53203C" d="M0 106Q90 94 152 146Q235 146 327 200H0ZM462 200Q526 177 551 150Q568 147 600 127V200Z" />
      <Cypresses transform="translate(64 156) scale(-2.55 2.55)" fill="#321A36" />
      <Path fill="#351830" d="M0 124Q125 153 172 174Q238 171 278 200H0ZM497 200Q537 179 600 166V200Z" />
      <Path fill="#DA6942" d="M119 151Q225 150 288 196Q200 152 119 151M462 200Q566 164 600 127Q576 173 462 200" />
    </>
  );
}

const alpineRidge = 'M90 134L149 92L167 98L194 74L204 83L213 80L233 98L247 91L254 94L287 61L295 66L300 66L319 92L337 80L352 96L360 94L384 112L414 86L420 88L443 72L471 96L495 89L558 134Z';

function Pines({ transform, fill }: { transform: string; fill: string }) {
  return (
    <Path transform={transform} fill={fill}
      d="M-38 0L-30 -17L-33 -16L-26 -36L-20 -16L-23 -17L-17 -5L-11 -24L-15 -22L-6 -48L-10 -46L0 -79L10 -46L6 -48L15 -22L11 -24L18 -7L23 -18L20 -17L29 -47L38 -17L35 -18L43 0Z" />
  );
}

function Aurora({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'sky'} colors={['#171453', '#503799', '#BC79DE', '#FFC5DB']} />
        <LinearGradient id={id + 'curtain'} x1="0%" x2="0%" y1="0%" y2="100%">
          <Stop offset="0%" stopColor="#8377FF" stopOpacity={0} />
          <Stop offset="54%" stopColor="#77CCFF" stopOpacity={0.38} />
          <Stop offset="89%" stopColor="#7FFFD6" stopOpacity={0.94} />
          <Stop offset="100%" stopColor="#E0FFEE" stopOpacity={0.05} />
        </LinearGradient>
        <LinearGradient id={id + 'veil'} x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#806DFF" stopOpacity={0} />
          <Stop offset="68%" stopColor="#C898FF" stopOpacity={0.7} />
          <Stop offset="100%" stopColor="#FFB0E7" />
        </LinearGradient>
        <Vertical id={id + 'water'} colors={['#F694E0', '#A27DF5', '#534ACE', '#192869']} />
        <LinearGradient id={id + 'reflection'} x1="0%" x2="100%" y1="0%" y2="0%">
          <Stop offset="0%" stopColor="#61E9FF" stopOpacity={0} />
          <Stop offset="45%" stopColor="#8CF9FF" stopOpacity={0.88} />
          <Stop offset="100%" stopColor="#ACE1F9" stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Rect width={600} height={132} fill={`url(#${id}sky)`} />
      {/* Overlapping bands of light with fine, tapering rays. */}
      <Path fill={`url(#${id}veil)`} d="M0 0H600V91C519 96 507 33 414 46C329 59 320 125 161 75C101 58 56 75 0 104Z" />
      <Path fill={`url(#${id}curtain)`} d="M0 -27H534C421 -17 377 76 249 57C151 42 166 125 0 82Z" />
      <Path fill={`url(#${id}curtain)`} opacity={0.88} d="M0 -10H384C330 38 294 47 237 43C143 37 111 101 0 46Z" />
      <Path fill="#87FDE6" opacity={0.35} d="M112 83Q162 65 207 52Q240 44 297 54Q223 47 199 57Q165 70 112 83M237 43Q320 45 372 8Q324 52 237 43M293 59Q356 52 422 6Q361 57 293 59" />
      <Path fill="#D0FFF8" opacity={0.15} d="M172 2L184 62L177 66ZM183 0L189 61L186 62ZM201 19L207 58L203 58ZM221 9L226 54L220 55ZM229 3L233 54H231ZM253 19L255 56L249 55ZM267 1L269 59L261 58ZM272 29L275 59H272ZM298 9L294 57L289 58ZM306 0L302 56L299 57ZM325 13L319 53L313 54ZM353 0L347 45L340 47ZM456 11L450 46L445 45ZM486 20L478 53L475 52Z" />
      <Path fill="#FA9AEA" opacity={0.54} d="M247 97C328 111 362 55 415 47Q461 38 499 67Q457 48 418 51C378 54 322 117 247 97" />
      <Path fill="#FFF9FD" d="M379 16A15 15 0 1 0 392 37A16 16 0 0 1 379 16" />
      <G fill="#FFFFFF">
        <Path d="M198 23L199 28L204 29L199 30L198 35L197 30L192 29L197 28ZM315 10L316 14L320 15L316 16L315 20L314 16L310 15L314 14ZM462 28L463 32L467 33L463 34L462 38L461 34L457 33L461 32ZM98 14L99 17L102 18L99 19L98 22L97 19L94 18L97 17Z" />
        <Path stroke="#FFE7FF" strokeWidth={2} strokeLinecap="round" d="M25 18h.1M53 47h.1M70 28h.1M85 39h.1M121 12h.1M135 35h.1M158 51h.1M171 16h.1M193 43h.1M213 11h.1M226 37h.1M247 17h.1M261 32h.1M288 12h.1M302 25h.1M324 43h.1M345 16h.1M400 10h.1M416 24h.1M432 14h.1M450 39h.1M459 17h.1M486 26h.1M499 41h.1M523 14h.1M539 37h.1M560 9h.1M569 52h.1" />
      </G>

      {/* Alpine skyline with lavender shadows and rose-lit snow. */}
      <Path fill="#A474C9" d="M0 128L96 47L142 85L159 67L196 91L211 83L225 86L244 77L265 93L319 70L343 91L370 69L387 83L403 77L436 98L483 51L513 70L555 46L600 93V132H0Z" />
      <Path fill="#503A99" d={alpineRidge} />
      <Path fill="#8761D3" d="M139 123L194 74L180 100L191 95L175 124ZM217 131L247 91L254 94L287 61L273 91L284 87L253 128ZM278 130L337 80L330 97L313 119L315 109L304 131ZM346 131L388 111L414 86L404 111L427 91L443 72L438 101L413 131Z" />
      <Path fill="#FFDFF4" d="M168 100L194 74L204 83L213 80L228 95L210 86L207 91L194 84L187 92L188 85ZM240 102L254 94L287 61L295 66H300L319 92L300 77L303 88L288 73L279 87L277 81L260 96L261 91ZM303 105L337 80L352 96L360 94L373 105L358 98L352 102L338 90L328 100L329 91ZM398 103L414 86L420 88L443 72L462 88L444 80L435 93L434 86L423 96L416 92Z" />
      <Path fill="#342977" d="M0 55L65 36L118 81L146 87L170 102L209 107L224 118L267 129H0ZM232 131L262 119L292 113L341 131ZM320 131L367 111L397 117L451 95L484 78L517 83L600 27V131Z" />

      <Rect y={129} width={600} height={71} fill={`url(#${id}water)`} />
      <Rect x={179} y={129} width={164} height={71} fill={`url(#${id}reflection)`} />
      <Path d={alpineRidge} fill="#373696" opacity={0.63} transform="translate(0 215) scale(1 -0.64)" />
      <Path fill="#5C52B8" d="M250 132L287 176L273 154L281 157ZM301 133L337 164L330 150L315 137ZM180 132L194 164L194 149L209 136Z" />
      <Path fill="#D6F9FF" opacity={0.78} d="M156 129H450L355 131H219ZM183 135H274L229 137ZM315 138L407 137L392 139ZM257 142H317L303 144ZM209 152H280L252 154ZM285 158H328L303 160ZM222 171H273L254 173ZM309 185H357L335 187ZM292 193H309L281 195Z" />
      <Path fill="#F7ADEB" d="M321 148H383L368 150H333ZM293 166H357L331 168ZM303 173H326L285 175ZM205 182H280L261 184Z" />
      <Path fill="#27216B" d="M0 129H253L220 137L230 139L128 173H0ZM369 129H600V172L426 150L432 145Z" />

      {/* Forested promontories. */}
      <Pines transform="translate(164 128) scale(0.45)" fill="#221F59" />
      <Pines transform="translate(192 130) scale(0.3)" fill="#221F59" />
      <Pines transform="translate(421 132) scale(0.39)" fill="#221F59" />
      <Path fill="#221F59" d="M0 91L135 108L254 133H0ZM357 134L489 110L600 73V135Z" />
      <Pines transform="translate(119 157) scale(1.23)" fill="#181943" />
      <Pines transform="translate(475 168) scale(1.38)" fill="#15153D" />
      <Pines transform="translate(424 174) scale(-0.68 0.68)" fill="#15153D" />
      <Path fill="#15153D" d="M0 100Q67 143 139 148L219 164H153L235 179H0ZM600 103L492 148L430 163L383 169H427L358 186H600Z" />
      <Pines transform="translate(38 182) scale(2.25)" fill="#0B1031" />
      <Pines transform="translate(555 170) scale(2.08)" fill="#0B1031" />
      <Path fill="#0B1031" d="M0 115L151 182L244 188L279 200H0ZM334 200L455 178L560 131L600 107V200Z" />
    </>
  );
}
