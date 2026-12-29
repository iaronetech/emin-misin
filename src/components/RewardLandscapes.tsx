import React from 'react';
import { Circle, Defs, G, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Birds, Glints, Sun, Vertical, type SceneProps } from './RewardScenery';

function Sakura({ transform }: { transform: string }) {
  return (
    <G transform={transform}>
      <Path fill="#E95187" d="M-68 6Q-74 -9 -59 -11Q-61 -25 -39 -20Q-32 -34 -15 -28Q-3 -44 15 -30Q36 -35 40 -18Q57 -23 57 -8Q82 -2 65 13Q58 24 41 19Q38 32 19 25Q3 38 -12 23Q-33 32 -42 18Q-61 24 -68 6Z" />
      <Path fill="#FF9EBE" d="M-68 6Q-75 -9 -59 -11Q-62 -25 -39 -20Q-32 -34 -15 -28Q-3 -44 15 -30Q36 -35 40 -18Q57 -23 57 -8Q70 -6 69 5Q57 0 52 9Q45 2 36 12Q28 -2 17 4Q21 15 8 14Q2 6 -8 10Q-26 4 -26 17Q-39 18 -41 8Q-56 14 -55 3Z" />
      <Path fill="#FFD7DC" d="M-55 -12Q-51 -23 -39 -20Q-32 -34 -15 -28Q-3 -44 15 -30Q32 -34 38 -21Q25 -24 20 -16Q7 -22 5 -12Q-13 -22 -21 -12Q-35 -21 -40 -9ZM-16 0Q-20 -9 -11 -9Q-5 -16 0 -7Q10 -6 2 0Q-2 9 -9 1ZM36 -5Q30 -12 40 -13Q45 -18 47 -10Q57 -7 48 -3Q40 1 36 -5Z" />
      <Path fill="#D54179" d="M-11 -5L-7 -8L-4 -4L-7 -1ZM39 -9L43 -11L46 -7L43 -5ZM-46 0L-43 -3L-40 1L-44 4Z" />
    </G>
  );
}

function PagodaTier({ transform }: { transform: string }) {
  return (
    <G transform={transform}>
      <Path fill="#8A2347" d="M-25 -3H25V22H-25Z" />
      <Path fill="#FFDCA2" d="M-21 6H-16V16H-21ZM-13 6H-8V16H-13ZM-5 6H5V16H-5ZM8 6H13V16H8ZM16 6H21V16H16Z" />
      <Path fill="#481A42" d="M-44 -5Q-25 0 0 -21Q25 0 44 -5L35 3H-35Z" />
      <Path fill="#F25965" d="M-42 -3Q0 2 42 -3L39 0Q0 4 -39 0ZM-30 16H30V19H-30Z" />
    </G>
  );
}

export function Blossom({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'sky'} colors={['#E973A2', '#FFB7C3', '#FFEAC3']} />
        <Vertical id={id + 'pond'} colors={['#FFE3CA', '#FFACC1', '#BF619F']} />
      </Defs>
      <Rect width={600} height={140} fill={`url(#${id}sky)`} />
      <Circle cx={263} cy={56} r={35} fill="#FC4E69" />
      <Path fill="#FFEEE0" opacity={0.85} d="M120 49L194 43L249 48ZM204 54L229 51L261 54ZM279 32L377 28L404 32ZM383 63L465 60L508 63Z" />
      <Path fill="#C97CAB" d="M105 117Q181 101 231 53L253 52Q294 94 369 113V132H105Z" />
      <Path fill="#FFF2DE" d="M200 78L231 53L253 52L286 79L260 67L266 77L246 64L238 71L235 65L212 85L220 71Z" />
      <Path fill="#A4548A" d="M0 71Q109 51 196 105L238 95L288 113L340 99L388 108Q476 36 600 47V141H0Z" />
      <Birds transform="translate(289 39) scale(0.58)" fill="#772A56" />
      <Rect y={131} width={600} height={69} fill={`url(#${id}pond)`} />
      <Path fill="#743769" d="M0 83L64 61Q121 107 177 112L224 131H0ZM279 135L319 112L388 101L418 84L455 92L600 54V136Z" />
      <Path fill="#AC517E" opacity={0.6} d="M0 131H224L186 142L202 144L115 171H0ZM281 135H600V176L366 167L388 162L329 158L356 155Z" />
      <Glints x={257} y={133} />

      {/* Three sweeping roofs above the far shore. */}
      <Path fill="#561D42" d="M341 31L344 25L347 56H341ZM338 38H350L348 41H340ZM337 45H351L349 48H339Z" />
      <Circle cx={344} cy={27} r={3} fill="#FFEAB0" />
      <PagodaTier transform="translate(344 66) scale(0.66)" />
      <PagodaTier transform="translate(344 86) scale(0.82)" />
      <PagodaTier transform="translate(344 109)" />
      <Path fill="#491940" d="M292 136L305 128L322 126L329 118L350 123L374 118L385 95L416 93L454 116L473 137Z" />
      <Sakura transform="translate(172 111) scale(0.76)" />
      <Sakura transform="translate(400 98) scale(0.54)" />
      <Sakura transform="translate(460 109) scale(0.88)" />
      <Path fill="#993158" opacity={0.35} d="M151 147Q244 220 338 147Q243 231 151 156ZM238 192H283L235 195Z" />
      <Path fill="#5C163C" d="M154 154Q243 66 333 154L326 164Q243 88 163 164Z" />
      <Path fill="none" stroke="#E3324B" strokeWidth={4} d="M154 142Q243 54 333 142M154 153Q243 65 333 153M175 117V140M198 102V126M221 93V117M244 90V113M267 93V117M290 102V126M313 117V140" />
      <Path fill="#64224E" d="M305 164L324 149L347 148L368 137L431 130L420 164Z" />
      <Sakura transform="translate(360 141) scale(0.51)" />
      <Path fill="#FFE1D1" d="M215 167H256L244 169ZM270 174H332L297 176ZM264 186H300L286 188Z" />

      {/* Overhanging boughs frame the bridge without covering the pagoda. */}
      <Path fill="#411937" d="M0 27L85 122L99 70L52 0H67L110 61L149 43L183 6L188 8L168 40L232 14L224 24L140 60L124 72L106 150Q163 137 213 173L253 200H0ZM360 200Q381 164 476 149L487 73L425 36L379 17L387 12L448 31L433 0H444L470 42L502 58L543 0H600V200Z" />
      <Sakura transform="translate(17 71) scale(1.25)" />
      <Sakura transform="translate(99 34) rotate(-14) scale(1.12)" />
      <Sakura transform="translate(190 7) rotate(-12) scale(0.83)" />
      <Sakura transform="translate(435 7) rotate(15) scale(0.9)" />
      <Sakura transform="translate(537 23) scale(1.48)" />
      <Sakura transform="translate(165 175) rotate(12) scale(0.95)" />
      <Sakura transform="translate(81 155) scale(1.25)" />
      <Sakura transform="translate(476 164) rotate(-10) scale(1.25)" />
      <Sakura transform="translate(393 190) rotate(-12) scale(0.88)" />
      <Path fill="#FFECDF" d="M186 55Q195 53 197 62Q189 64 186 55M158 71Q163 63 169 67Q166 76 158 71M291 80Q292 72 301 74Q299 81 291 80M386 54Q393 48 398 53Q395 60 386 54M432 70Q438 69 441 76Q434 78 432 70M322 172Q328 162 336 167Q333 176 322 172" />
      <Path fill="#E9507C" d="M235 174Q243 171 247 179Q235 183 235 174M304 190Q305 179 315 182Q313 192 304 190M378 67Q387 68 385 74Q377 77 378 67" />
    </>
  );
}

const firs = 'M-60 0L-50 -22L-54 -20L-47 -36L-51 -34L-42 -58L-34 -34L-38 -35L-30 -20L-35 -22L-27 -8L-15 -34L-23 -31L-10 -58L-16 -55L-5 -81L-9 -79L0 -108L9 -79L5 -81L16 -55L10 -58L23 -31L15 -34L25 -14L34 -30L28 -28L38 -48L34 -46L43 -71L51 -46L48 -48L58 -28L52 -30L64 0Z';

function Grove({ transform, fill }: { transform: string; fill: string }) {
  return (
    <G transform={transform} fill={fill}>
      <Path d={firs} />
      <Path d={firs} transform="translate(79 0) scale(0.62)" />
      <Path d={firs} transform="translate(-79 0) scale(-0.82 0.82)" />
    </G>
  );
}

export function Forest({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'sky'} colors={['#209E89', '#8ADD9F', '#EAF9AE']} />
        <Vertical id={id + 'creek'} colors={['#D0F49B', '#46C79D', '#007F78']} />
        <LinearGradient id={id + 'mist'} x1="0%" x2="0%" y1="0%" y2="100%">
          <Stop offset="0%" stopColor="#9CFFD0" stopOpacity={0} />
          <Stop offset="85%" stopColor="#D7FFC0" stopOpacity={0.58} />
          <Stop offset="100%" stopColor="#B7FFB7" stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Rect width={600} height={200} fill={`url(#${id}sky)`} />
      <Sun id={id} x={259} y={41} radius={22} />
      <Path fill="#67BF90" d="M0 14Q124 0 220 68L249 79Q279 62 309 65L372 25L444 65L577 0H600V130H0Z" />
      <Grove transform="translate(214 117) scale(0.5)" fill="#369F79" />
      <Grove transform="translate(336 110) scale(0.58)" fill="#369F79" />
      <Grove transform="translate(136 135) scale(1.08)" fill="#137B67" />
      <Grove transform="translate(405 135) scale(-1.05 1.05)" fill="#137B67" />
      <Rect y={44} width={600} height={109} fill={`url(#${id}mist)`} />
      <Path fill="#FFFAC0" opacity={0.23} d="M257 0H281L109 178H26ZM306 0H318L211 156H156ZM327 0H332L269 139H241Z" />
      <Grove transform="translate(144 153) scale(1.28)" fill="#07584F" />
      <Grove transform="translate(471 152) scale(-1.67 1.67)" fill="#07584F" />
      <Grove transform="translate(240 144) scale(0.57)" fill="#13725D" />
      <Grove transform="translate(363 139) scale(0.65)" fill="#106754" />
      <Path fill="#18835D" d="M0 96L192 139Q251 121 338 127L425 113L600 135V200H0Z" />
      <Path fill="#86D865" d="M131 162Q262 120 391 135L302 156L225 159Z" />

      {/* Warm light spills from the timber cabin into the clearing. */}
      <Path fill="#FFFED4" opacity={0.67} d="M320 78C297 64 339 66 315 54Q292 45 321 35C305 52 359 56 325 68Q320 70 320 78" />
      <Path fill="#492735" d="M315 69H327V94H315ZM264 107L289 77H332L353 106V137H264Z" />
      <Path fill="#B8592D" d="M264 132V104L288 80L311 105V133Z" />
      <Path fill="#82402A" d="M264 108L288 80L311 105V116L288 90L264 116ZM264 134H353V138H264Z" />
      <Path fill="#132F32" d="M251 111L287 71H332L363 107H316L288 80L261 111Z" />
      <Path fill="#44AE67" d="M249 111L286 69H333L338 75L291 74L258 110Z" />
      <Path fill="#FF872E" d="M260 109L288 79L315 107H353V111H311L288 87L264 111Z" />
      <Path fill="#FFDB58" d="M277 134V109H297V134ZM321 116H344V130H321Z" />
      <Path fill="#FFFCC3" d="M280 112H293V134H280ZM323 118H342V128H323Z" />
      <Circle cx={288} cy={100} r={4} fill="#FFDF76" />
      <Path stroke="#813929" strokeWidth={2} d="M332 115V131M320 123H345" />
      <Path fill="#FFE77F" d="M278 134H296L334 151H239Z" />
      <Path fill={`url(#${id}creek)`} d="M160 147H491Q440 167 354 170L448 200H145Q178 178 272 167Q230 166 160 147Z" />
      <Glints x={287} y={147} />
      <Path fill="#ACFFE1" d="M187 152L259 151L224 154ZM309 155H419L375 157ZM214 183L293 181L237 185ZM317 190H396L348 193Z" />

      <Path fill="#075344" d="M0 74L151 130L236 144L252 158L209 162L262 170L168 184L216 200H0ZM600 37L435 137L384 139L349 152L391 153L324 168L406 179L355 200H600Z" />
      <Path fill="#51B25A" d="M127 121Q215 126 245 147Q219 141 174 145ZM324 168Q373 151 422 155Q375 158 364 171ZM146 185Q198 165 248 170Q187 174 169 188Z" />
      <Grove transform="translate(-25 187) scale(2.11)" fill="#043433" />
      <Grove transform="translate(646 184) scale(2.24)" fill="#032F32" />
      <Path fill="#012B2B" d="M0 139Q57 124 127 167Q165 157 193 183Q218 182 245 200H0ZM338 200Q355 182 419 179Q460 145 515 162L600 119V200Z" />
      <Path fill="#139358" d="M156 200Q154 185 122 169Q146 170 161 190Q155 171 135 161Q162 166 167 188Q177 163 203 161Q183 172 165 200ZM398 200Q380 185 362 189Q383 180 400 193Q398 167 430 152Q411 170 407 193Q425 166 459 172Q433 178 409 200Z" />
      <Path stroke="#EDFF84" strokeLinecap="round" strokeWidth={3} d="M121 139h0.1M138 99h0.1M184 151h0.1M205 113h0.1M229 141h0.1M367 103h0.1M394 123h0.1M439 135h0.1M453 93h0.1M463 167h0.1M495 128h0.1" />
    </>
  );
}

export function Harbor({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'sky'} colors={['#0A2277', '#175ADB', '#6F9DFF', '#FFB4A3']} />
        <Vertical id={id + 'water'} colors={['#678DFC', '#154BC3', '#09256B']} />
        <RadialGradient id={id + 'lamp'}>
          <Stop offset="0%" stopColor="#FFFFC2" />
          <Stop offset="35%" stopColor="#FFCD69" stopOpacity={0.6} />
          <Stop offset="100%" stopColor="#FFDE88" stopOpacity={0} />
        </RadialGradient>
        <LinearGradient id={id + 'beam'} x1="0%" x2="100%" y1="0%" y2="0%">
          <Stop offset="0%" stopColor="#FFF1AA" stopOpacity={0} />
          <Stop offset="100%" stopColor="#FFFFBD" stopOpacity={0.76} />
        </LinearGradient>
      </Defs>
      <Rect width={600} height={134} fill={`url(#${id}sky)`} />
      <Circle cx={243} cy={43} r={17} fill="#FFF9DA" />
      <Path stroke="#FFFED3" strokeWidth={1.9} strokeLinecap="round" d="M14 19h0.1M39 46h0.1M84 22h0.1M93 48h0.1M110 42h0.1M141 13h0.1M176 35h0.1M205 25h0.1M264 12h0.1M278 51h0.1M307 23h0.1M359 17h0.1M384 36h0.1M415 12h0.1M477 30h0.1M492 18h0.1M554 36h0.1M572 53h0.1" />
      <Path fill="#C2DAFF" opacity={0.6} d="M86 61Q117 53 146 57L199 63ZM175 67Q210 59 256 64ZM380 80L419 75Q433 64 470 74L495 79ZM474 64L558 59L600 62Z" />
      <Path fill="#3756B4" d="M0 63L45 53L104 84L139 91L169 105L207 102L248 119L270 116L309 127L363 127L399 108L423 112L470 92L496 97L562 62L600 58V132H0Z" />
      <Path fill="#1B368C" d="M0 77L97 101L157 103L196 118L234 131H0ZM354 131L436 118L453 110L483 113L537 77L600 83V131Z" />
      <Path fill="#0A235F" d="M0 88L94 113H116V105H126V111H138V100H148V114H160V109H172V120H180V116H189V122H202L213 130H0ZM426 132L464 123V116H471V120H485V106H498V115H512V107H526V94H532V86H539V95H552V114L600 97V132Z" />
      <Path stroke="#FFE794" strokeWidth={3} d="M59 112h6m4 0h5m5 4h8m6 0h5M107 121h7m8 0h4m6 0h9m6 -4h6m2 7h17m4 0h4m3 0h8M141 105h4M469 124h8m7 -3h8m3 0h5m3 4h13m6 -8h6m3 0h5m6 6h9M533 99h3" />

      <Rect y={130} width={600} height={70} fill={`url(#${id}water)`} />
      <Path fill="#A4D2FF" d="M119 130H293L268 132H168ZM362 134H525L459 136ZM140 151H216L161 153ZM243 171H341L308 173ZM356 184H496L412 187Z" />
      <Path fill="#FFC45A" opacity={0.8} d="M123 134H151L128 136H106ZM155 138H185L164 140ZM130 144H167L144 146ZM155 151H178L149 153ZM452 134H516L493 137H455ZM460 141H504L468 143ZM453 149H477L458 151ZM431 163H468L456 165Z" />
      <Glints x={243} y={131} />
      <Path fill="#092562" d="M262 151L287 146L307 127L340 122L384 134L415 151L403 157L383 159L392 164L360 170L341 168L317 180L292 172L316 163L290 160Z" />
      <Path fill="#648AF8" d="M270 154L344 151L389 155L340 156ZM278 161L340 160L318 163ZM328 171H376L366 173Z" />

      {/* The beam and lantern cast a pool of gold against the cobalt sky. */}
      <Path fill={`url(#${id}beam)`} d="M325 49L60 76L67 155L325 55Z" />
      <Circle cx={325} cy={52} r={36} fill={`url(#${id}lamp)`} />
      <Path fill="#FFF4CD" d="M314 61H336L345 133H305Z" />
      <Path fill="#F95348" d="M312 75H338L340 90H310ZM308 107H342L344 122H306Z" />
      <Path fill="#263B91" opacity={0.65} d="M326 61H336L345 132H330Z" />
      <Path fill="#0A2059" d="M310 43L323 36V30H327V36L340 43ZM309 59H341V65H309ZM314 43H336V60H314ZM317 132V121A4 4 0 0 1 325 121V132ZM318 79V74A2 2 0 0 1 322 74V79ZM318 102V97A2 2 0 0 1 322 97V102Z" />
      <Path fill="#FFF394" d="M316 44H334V58H316Z" />
      <Circle cx={325} cy={51} r={5} fill="#FFFFFF" />
      <Path fill="#FFE6A9" d="M345 126V112L357 103L370 113V131Z" />
      <Path fill="#D04B53" d="M340 114L355 101H369L384 114H369L356 105Z" />
      <Path fill="#10275A" d="M369 114H381V134H369ZM352 117H356V122H352ZM360 117H364V122H360Z" />
      <Path fill="#0A1946" d="M250 151L278 142L287 131L309 128L339 131L350 125L381 128L402 143L413 144L425 154Z" />
      <Path fill="#4661C3" d="M276 142L287 131L320 128L294 136L298 140L280 144ZM323 142L350 125L381 128L356 130L347 139ZM374 148L397 141L403 146Z" />
      <Birds transform="translate(359 79) scale(0.76)" fill="#13276E" />

      {/* Fishing boat tied up inside the breakwater. */}
      <Path fill="#0A174B" d="M143 156H203L194 165H157ZM159 143H185V156H159ZM164 127H167V145H164ZM180 134H182V143H180Z" />
      <Path fill="#FFC36A" d="M162 145H171V151H162ZM174 145H182V151H174ZM148 158H199L197 160H151ZM156 170H189L175 173Z" />
      <Path fill="#0B205B" d="M0 114L95 140L118 159L138 170L192 181L233 200H0ZM600 118L537 137L477 172L418 180L377 200H600Z" />
      <Path fill="#060F35" d="M0 133L73 137L121 177L153 175L212 200H0ZM600 148L556 157L518 182L487 181L445 200H600Z" />
      <Path fill="#457DEB" d="M73 137L117 151L133 164L116 163ZM106 186L153 175L179 184L150 181ZM460 195L485 180L518 182L494 184ZM520 154L586 120L553 145Z" />
    </>
  );
}

function Camel({ transform }: { transform: string }) {
  return (
    <G transform={transform}>
      <Path fill="#512630" d="M-20 -9Q-15 -13 -17 -20Q-17 -25 -12 -26Q-8 -26 -5 -32Q0 -40 6 -31L11 -26Q16 -23 18 -34Q18 -39 23 -39L22 -43L26 -40L32 -37Q34 -33 27 -34L25 -34Q24 -15 14 -16L15 -9L20 -1L15 -1L9 -13L6 0H2L6 -16Q-1 -13 -9 -16L-6 -10L-7 0H-11L-10 -8L-14 -13L-18 -7L-22 0H-26L-19 -13L-17 -21ZM-17 -23Q-22 -20 -21 -12L-24 -14Q-24 -23 -16 -25Z" />
      <Path fill="#DF642B" d="M-9 -28Q0 -25 8 -29L9 -21Q-1 -18 -8 -21Z" />
      <Path fill="#FFCE63" d="M-8 -24Q0 -22 8 -25L8 -23Q0 -20 -8 -22Z" />
    </G>
  );
}

export function Dunes({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'sky'} colors={['#FF8D21', '#FFC53C', '#FFE88E']} />
        <Vertical id={id + 'sand'} colors={['#FFCF54', '#EF7F21', '#C5501C']} />
        <Vertical id={id + 'shade'} colors={['#BE431F', '#89302C', '#5E252F']} />
      </Defs>
      <Rect width={600} height={200} fill={`url(#${id}sky)`} />
      <Sun id={id} x={293} y={85} radius={63} />
      <Path fill="#FFF1AD" opacity={0.63} d="M35 47Q67 48 89 41Q121 40 145 47L185 51H51ZM154 59L246 56L266 59ZM382 38Q418 27 475 37L529 40ZM350 49L394 46L425 49Z" />
      <Birds transform="translate(175 31) scale(0.79)" fill="#AF4522" />
      <Path fill="#FBB442" d="M0 64L36 54L62 55L79 90L121 102L189 78L206 76L224 95L262 115L354 119L402 78L433 76L449 57L480 57L492 78L600 49V142H0Z" />
      <Path fill="#EF8920" d="M0 46L55 44L66 66L87 70L94 93L142 104Q177 95 212 117L264 136H0ZM404 112L453 88L483 85L513 50L526 45L547 47L555 34L600 32V156Z" />
      <Path fill="#D06323" d="M0 46L55 44L39 63L43 78L27 87L85 110L0 102ZM66 66L87 70L74 75L78 85ZM466 101L517 75L513 50L526 45L533 74L558 92L542 98L600 90V128Z" />
      <Path fill="#FFA32E" d="M0 79C144 95 180 153 279 141C380 121 445 76 600 80V200H0Z" />
      <Path fill="#FDCF58" d="M0 130Q64 87 150 118L242 150L0 186ZM370 104Q475 75 600 107V137Z" />

      {/* A caravan follows the sunlit crest. */}
      <Path fill={`url(#${id}sand)`} d="M0 175C161 180 245 115 370 99C432 91 513 124 600 123V200H0Z" />
      <Path fill="#FFE578" d="M0 175C161 180 245 115 370 99C303 112 252 135 191 155Q91 188 0 175" />
      <Path fill="#BE4823" opacity={0.74} d="M209 142L241 131L223 143L216 155L196 164L201 156L188 161L183 156ZM266 125L296 115L291 130L297 139L292 150L284 152L279 143L273 150L269 139L273 132ZM317 109L347 103L351 113L370 123L365 130L349 126L342 126L340 119ZM369 100L379 99L412 125L407 125Z" />
      <Path fill="none" stroke="#743427" strokeWidth={1.2} d="M241 102Q253 121 269 106M297 89Q310 107 322 92M349 78Q360 99 371 89" />
      <Camel transform="translate(228 136) rotate(-13) scale(0.77)" />
      <Camel transform="translate(282 119) rotate(-10) scale(0.72)" />
      <Camel transform="translate(333 106) rotate(-7) scale(0.67)" />
      <Circle cx={375} cy={81} r={3} fill="#62282A" />
      <Path fill="#632630" d="M374 83L378 84L381 96L377 96L382 99H378L375 96L372 101H369L371 97L367 98L372 89L368 90L369 88Z" />
      <Path fill="#E66428" d="M371 81Q375 75 379 80L375 82L362 81Z" />

      {/* Alternating faces of the foreground dunes. */}
      <Path fill={`url(#${id}shade)`} d="M370 99C433 91 513 124 600 123V200H282Q360 180 433 154C480 139 453 98 370 99" />
      <Path fill="#F38B1F" d="M0 116Q97 126 147 166Q218 183 286 200H0ZM265 200C434 187 476 117 600 145V200Z" />
      <Path fill="#FFE174" d="M292 200Q376 186 472 153Q524 136 577 142Q516 136 447 171Q388 194 292 200ZM0 114Q87 112 153 166Q91 128 0 124Z" />
      <Path fill="#9D3628" d="M0 118C142 127 88 167 258 200H0ZM334 200Q489 186 600 155V200Z" />
      <Path fill="#582233" d="M0 143Q105 188 207 200H0ZM448 200Q501 162 600 156V200Z" />
      <Path fill="none" stroke="#BE5119" strokeWidth={1.5} d="M322 156Q358 149 389 144M299 167Q364 153 406 148M291 175Q366 162 386 156M104 134L127 143M105 140L135 151M117 149L150 161" />
    </>
  );
}

function Balloon({ transform, color, stripe }: { transform: string; color: string; stripe: string }) {
  return (
    <G transform={transform}>
      <Path fill="#70203B" d="M-9 66L-5 81H5L9 66H7L3 77H-3L-7 66ZM-6 79H6L4 87H-4Z" />
      <Path fill={color} d="M-9 69C-16 54 -38 46 -38 17C-38 -29 38 -29 38 17C38 46 16 54 9 69Z" />
      <Path fill={stripe} d="M-7 69C-12 50 -26 41 -26 15Q-26 -16 0 -17C-29 -13 -8 46 -4 69ZM4 69C8 46 29 -13 0 -17Q26 -16 26 15C26 41 12 50 7 69Z" />
      <Path fill={stripe} d="M-38 16L-27 23L-15 17L0 25L15 17L27 23L38 16L37 26L27 33L15 27L0 35L-15 27L-27 33L-37 26Z" />
      <Path fill="#661640" opacity={0.24} d="M0 -17C33 -15 21 33 3 69H9C16 54 38 46 38 17Q36 -16 0 -17" />
      <Path fill="#FFF4BC" opacity={0.4} d="M-35 15Q-34 -5 -14 -12Q-29 0 -31 17Z" />
      <Path fill="#821933" d="M-12 64H12L9 70H-9Z" />
      <Path fill="#FFB239" d="M-9 66H9L8 68H-8ZM-5 79H5V81H-5Z" />
    </G>
  );
}

function Chimney({ transform }: { transform: string }) {
  return (
    <G transform={transform}>
      <Path fill="#B44148" d="M-9 0H10L13 26L26 53L25 64L43 89H-41L-23 61L-21 39L-15 30Z" />
      <Path fill="#FF9452" d="M-9 0H3L-4 17L-3 34L-15 63L-8 56L-23 89H-41L-23 61L-21 39L-15 30Z" />
      <Path fill="#E96643" d="M7 13L9 39L19 53L10 50L12 71L4 48L0 37Z" />
      <Path fill="#6A203A" d="M-17 5L-14 -4L-7 -9L-3 -17L5 -21L11 -8L16 -3L18 6L8 8L-5 5ZM-12 49V42A3 3 0 0 1 -6 42V49ZM-4 58V53A2 2 0 0 1 0 53V58ZM-8 78V71A5 5 0 0 1 2 71V78Z" />
      <Path fill="#BC4441" d="M-17 5L-14 -4L-7 -9L-3 -17L5 -21L0 -9L-9 4Z" />
    </G>
  );
}

export function Cappadocia({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'sky'} colors={['#9D1D51', '#F64A54', '#FF8B4D', '#FFCE78']} />
        <Vertical id={id + 'valley'} colors={['#FC7852', '#B92A3C', '#6E1431']} />
      </Defs>
      <Rect width={600} height={177} fill={`url(#${id}sky)`} />
      <Sun id={id} x={261} y={101} radius={32} />
      <Path fill="#FFBA7E" opacity={0.63} d="M16 32L68 26L118 34ZM98 41L202 37L242 42ZM173 47L214 46L250 48ZM337 22L402 17L434 22ZM395 54L480 43L556 54ZM454 63L545 61L592 64Z" />
      <Path fill="#FFA276" d="M0 78L68 91L87 83L116 93L186 96L205 106L232 100L291 121L353 112L393 85L416 89L471 69L535 90L600 61V165H0Z" />
      <Path fill="#E86351" d="M0 77Q92 66 140 102L174 111L247 114L292 138L365 114L410 110L460 85L504 80L543 91L600 64V165H0Z" />
      <Path fill="#C5404A" d="M0 115L85 89L130 118L185 111L270 140L323 143L387 125L412 102L451 98L544 82L600 96V171H0Z" />

      {/* Balloon envelopes alternate between warm and cool woven panels. */}
      <Balloon transform="translate(129 45) scale(0.64)" color="#922147" stripe="#FFAA50" />
      <Balloon transform="translate(186 76) scale(0.29)" color="#BF2854" stripe="#FFDA88" />
      <Balloon transform="translate(234 26) scale(0.39)" color="#FFBA43" stripe="#EF2848" />
      <Balloon transform="translate(275 63) scale(0.21)" color="#9B2756" stripe="#FFA552" />
      <Balloon transform="translate(382 51) scale(0.46)" color="#A82042" stripe="#FFD483" />
      <Balloon transform="translate(449 19) scale(0.71)" color="#D32038" stripe="#FFAF39" />
      <Balloon transform="translate(520 46) scale(0.26)" color="#981C43" stripe="#FFD875" />
      <Balloon transform="translate(319 31)" color="#EE243A" stripe="#FFF1B2" />

      {/* Carved tuff dwellings and dark volcanic caps. */}
      <Path fill={`url(#${id}valley)`} d="M0 124L99 100L204 131L289 143L344 133L426 122L570 113L600 106V200H0Z" />
      <Path fill="#FFAD5B" d="M240 140Q303 158 352 137Q279 151 319 166L352 183L355 200H296Q341 194 299 169Q280 159 290 153Z" />
      <Chimney transform="translate(246 118) scale(0.55)" />
      <Chimney transform="translate(197 94) scale(0.98)" />
      <Chimney transform="translate(356 135) scale(0.57)" />
      <Chimney transform="translate(396 110) scale(0.83)" />
      <Chimney transform="translate(476 100) scale(1.02)" />
      <Path fill="#8D193D" d="M0 76L94 95L136 151L193 155L247 162L278 184L334 200H0ZM343 200L372 167L413 173L476 139L513 94L575 85L600 93V200Z" />
      <Chimney transform="translate(70 69) scale(1.57)" />
      <Chimney transform="translate(146 126) scale(1.05)" />
      <Chimney transform="translate(448 135) scale(1.2)" />
      <Chimney transform="translate(548 64) scale(1.67)" />
      <Path fill="#5B1335" d="M0 112L77 147L110 179L172 167L230 193L301 200H0ZM366 200L447 175L493 180L527 154L600 133V200Z" />
      <Path fill="#FF8546" d="M119 183L178 169L202 177L166 175ZM201 158L247 162L279 184L238 168ZM391 192L443 173L469 179L443 180ZM480 169L526 149L566 149L534 154Z" />
    </>
  );
}
