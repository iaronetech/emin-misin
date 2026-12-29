import { Circle, Defs, G, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Birds, Sun, Vertical, type SceneProps } from './RewardScenery';

function Highrise({ transform, light }: { transform: string; light: string }) {
  return (
    <G transform={transform}>
      <Path fill="#0D0A37" d="M0 0V-76L29 -91V0Z" />
      <Path fill="#392373" d="M29 -91L40 -81V0H29Z" />
      <Path fill={light} d="M0 -76L29 -91V-24L26 -27V-85L0 -73ZM4 -65L22 -72V-69L4 -63ZM4 -57L22 -63V-61L4 -55ZM4 -49L22 -54V-52L4 -47ZM4 -29H9V-26H4ZM14 -29H21V-26H14ZM4 -17H9V-14H4ZM14 -22H21V-19H14Z" />
      <Path fill="#C58DFF" d="M32 -76L36 -73V-59L32 -61ZM32 -56L36 -54V-26L32 -27Z" />
    </G>
  );
}

export function Neon({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'night'} colors={['#0E0A46', '#5C1897', '#ED208C', '#FF855F']} />
        <Vertical id={id + 'disc'} colors={['#FFF497', '#FF9A51', '#FF507D']} />
        <Vertical id={id + 'bay'} colors={['#772CAC', '#381663', '#0C0C38']} />
        <RadialGradient id={id + 'glow'}>
          <Stop offset="0%" stopColor="#FF813D" />
          <Stop offset="100%" stopColor="#FF0CBF" stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Rect width={600} height={140} fill={`url(#${id}night)`} />
      <Circle cx={299} cy={74} r={113} fill={`url(#${id}glow)`} />
      <Path fill="#FFF4FC" d="M160 14H162V16H160ZM272 13H274V15H272ZM252 33H254V35H252ZM331 19H333V21H331ZM397 14H399V16H397ZM183 42H185V44H183ZM490 27H492V29H490ZM190 18L191 22L195 23L191 24L190 28L189 24L185 23L189 22ZM380 32L381 36L385 37L381 38L380 42L379 38L375 37L379 36Z" />
      {/* A striped sun over the far bank. */}
      <Path fill={`url(#${id}disc)`} d="M253 68A46 46 0 0 1 345 68ZM253 70H345L344 78H254ZM255 81H343L340 88H258ZM260 92H338L334 98H264ZM270 103H328Q299 126 270 103Z" />
      <Path fill="#973AAB" d="M0 140V74H176V51H184V74H244V65H258V91H267V80H276V101H284V94H296V116H313V96H328V83H334V75H347V62H390V51H439V78H600V140Z" />
      <Path fill="#421567" d="M0 139V61H101V41H138V74H168V54H198V93H243V112H259V97H275V117H280V104H292V126H304V109H318V119H339V88H365V80H378V57H407V92H427V37H453V75H480V51H600V139Z" />
      <Highrise transform="translate(205 137) scale(1 1.2)" light="#39F5FF" />
      <Highrise transform="translate(176 137) scale(-1.3 1.57)" light="#FF26B4" />
      <Highrise transform="translate(405 137) scale(-0.9 0.8)" light="#FF48DC" />
      <Highrise transform="translate(423 137) scale(1.22 1.23)" light="#4AFAF2" />
      <Path fill="#120A38" d="M0 10H78V75H98V97H124V72H157V117H173V85H181V65H196V85H201V135H0ZM238 137V79H260V137ZM393 137V69L413 46L427 69V137ZM460 137V82H486V35H502V24H525V59H541V77H570V12H600V137Z" />
      <Path fill="#FE32AE" d="M190 28L192 65H188ZM182 72H195V76H182ZM184 89H190V121H184ZM238 79H260V118H257V82H238ZM414 48L417 53V117H414ZM487 35H490V96H487ZM501 24H525V29H501Z" />
      <Path fill="#3FEAFF" d="M108 100H142V103H108ZM108 107H142V110H108ZM241 87H253V91H241ZM241 95H253V97H241ZM241 103H253V105H241ZM241 111H253V113H241ZM397 72H408V76H397ZM397 82H408V86H397ZM397 92H408V96H397ZM497 42H520V48H497ZM497 55H520V58H497Z" />

      {/* Observation deck on a needle tower. */}
      <Path fill="#100F44" d="M337 134L350 65L355 17L360 65L371 134ZM330 57Q355 44 380 57L373 66Q355 73 337 66Z" />
      <Path fill="#2CF9FF" d="M346 134L354 72L352 134ZM333 55Q356 47 377 55Q356 52 333 55M339 63Q355 67 371 63L369 66Q355 70 341 66Z" />
      <Path fill="#FF4CBF" d="M355 27L358 49H352ZM327 56Q355 63 383 56L378 60Q355 65 332 60ZM358 71L367 134H362Z" />
      <Circle cx={355} cy={17} r={6} fill="#FF1785" opacity={0.35} />
      <Circle cx={355} cy={17} r={2.5} fill="#FFF0DE" />

      <Rect width={600} y={135} height={65} fill={`url(#${id}bay)`} />
      <Path fill="#100D37" d="M0 111H110V118H197V124H264V130H337V121H400V110H500V98H600V153L470 149L356 137H242L110 150L0 166Z" />
      <Path fill="#FF2DAD" d="M0 143L253 131H349L600 141V146L349 133H253L0 149ZM169 122H198V125H169ZM207 126H226V129H207ZM373 125H391V128H373ZM407 113H459V116H407Z" />
      <Path fill="#40FAF8" d="M0 152L235 135L135 145L0 158ZM372 137L600 149V155ZM262 131H306V133H262ZM322 131H335V133H322Z" />
      <Path fill="#FF499E" opacity={0.75} d="M259 138H331L302 141L322 143L279 145L294 148H314L302 151L260 152L284 154H327L312 157L317 161H269L285 162L278 165L318 166L303 170L329 172L290 174L279 170L252 168L267 164L245 161L263 158L254 155L271 149L258 145L271 142ZM144 151L206 145L174 151L198 154L130 158L164 153ZM405 151L484 156L431 157L456 162H400L427 157ZM247 180L301 178L289 182ZM282 190L342 185L323 191Z" />
      <Path fill="#29DDEB" d="M211 142H249L224 145L248 147L207 150L221 146ZM202 154H242L219 157L234 159L188 162L211 158ZM171 170L246 164L212 170ZM325 142H372L358 144L376 147H330L349 145ZM338 150H383L359 153L379 156L332 155L351 152ZM360 160L419 164L345 164ZM324 169H377L359 172ZM366 181L427 183L399 186Z" />
      <Path fill="#FFD786" d="M264 139H318L284 141ZM276 144H310L287 146ZM282 148H301L296 151H284ZM271 155H319L303 157H277ZM287 162H304L293 164ZM284 167H316L299 169Z" />
      <Path fill="#070A2E" d="M0 163L155 152L30 172L217 178L72 181L222 200H0ZM600 156L503 160L536 168L417 173L519 176L393 196L600 191Z" />
    </>
  );
}

function LavenderSprigs({ transform }: { transform: string }) {
  return (
    <G transform={transform}>
      <Path stroke="#DBA8FF" strokeWidth={1.4} fill="none" d="M0 0L-4 -14M3 0L5 -18M8 0L14 -13M13 2L22 -5" />
      <Path fill="#FECBF8" d="M-4 -10Q-11 -11 -7 -16Q-9 -23 -5 -19L-3 -15Q0 -13 -4 -10M5 -13Q0 -15 4 -19Q3 -25 7 -26Q9 -24 7 -19Q10 -16 5 -13M12 -9Q9 -11 14 -15Q16 -21 18 -17L17 -13Q18 -10 12 -9M18 -3Q18 -7 23 -7Q28 -11 27 -6Q24 -2 18 -3" />
    </G>
  );
}

function MillSail({ angle }: { angle: number }) {
  return (
    <G transform={`rotate(${angle})`}>
      <Path fill="#49234E" d="M-1.8 0L-2 -13H-5L-7 -48H7L5 -13H2L1.8 0Z" />
      <Path fill="#FFE4B9" d="M-4.5 -46H4.5L3 -15H-3Z" />
      <Path stroke="#AD5957" strokeWidth={1.4} d="M0 -46V-15M-5 -39H5M-5 -31H5M-5 -23H5" />
    </G>
  );
}

export function Lavender({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'sky'} colors={['#8664D7', '#ECA8EC', '#FFCCAB', '#FFEEB8']} />
        <Vertical id={id + 'earth'} colors={['#FFD68B', '#E69281', '#846095']} />
        <Vertical id={id + 'bloom'} colors={['#A061C9', '#723AAF', '#341B68']} />
      </Defs>
      <Rect width={600} height={133} fill={`url(#${id}sky)`} />
      <Sun id={id} x={240} y={72} radius={26} />
      <Path fill="#FFE1D8" d="M62 37L106 34Q110 22 136 26Q163 10 185 28Q206 23 213 36L252 39ZM111 45L186 42L161 47ZM351 52L416 46Q428 29 442 39Q461 19 488 33Q507 28 513 44L571 50ZM361 62L451 58L410 64ZM165 69L211 66L237 70Z" />
      <Birds transform="translate(363 24) scale(0.86)" fill="#7B3E79" />
      <Path fill="#E79AB3" d="M0 70Q72 35 161 79Q207 68 255 95Q280 100 344 92Q364 72 398 78Q445 52 511 71Q553 41 600 43V125H0Z" />
      <Path fill="#B66BB0" d="M0 59Q87 83 118 111Q186 67 275 104L335 105Q413 70 458 89Q523 70 600 85V125H0Z" />
      <Path fill="#704196" d="M0 101Q75 78 167 95L282 115L431 99Q519 78 600 91V131H0Z" />
      <Path fill="#492D72" d="M106 112Q93 99 106 48Q117 90 109 112M120 112Q112 95 123 70Q130 94 123 112M149 116Q141 108 149 85Q158 101 153 116M366 119Q358 102 368 81Q377 106 370 119M381 119Q369 106 381 54Q394 96 385 119M397 118Q390 103 398 73Q408 106 401 118M467 112Q456 94 466 59Q478 100 471 112Z" />
      <Path fill="#FFD08F" d="M163 112V96H202V116ZM185 112V87L198 80L207 88V109Z" />
      <Path fill="#993C67" d="M154 97L165 89H182L196 79H205L215 91H206L197 84L187 91V97ZM193 109V99Q196 94 199 99V109M171 100H176V104H171Z" />
      <Path fill="#FFB278" d="M0 99Q117 88 233 113Q314 98 419 116Q509 95 600 87V141H0Z" />
      {/* The mill's sunset-facing stone wall is brightest on the left. */}
      <Path fill="#FFECB9" d="M294 66H329L337 115H286Z" />
      <Path fill="#D8757D" d="M314 67H329L337 115H306Q321 97 314 67" />
      <Path fill="#963655" d="M287 67L311 43L336 67L322 70H300Z" />
      <Path fill="#F07356" d="M287 67L311 43L307 66Z" />
      <Path fill="#542454" d="M288 66H334L331 70H292ZM301 114V102Q307 93 313 102V114ZM304 88V81Q307 76 310 81V88ZM320 91V85H324V91Z" />
      <G transform="translate(311 66) rotate(32)">
        {[0, 90, 180, 270].map(angle => <MillSail key={angle} angle={angle} />)}
        <Circle r={6} fill="#502052" />
        <Circle r={3} fill="#FFC887" />
      </G>

      {/* Curved furrows and sunlit crowns converge below the mill. */}
      <Path fill={`url(#${id}earth)`} d="M0 119Q175 135 274 112Q317 107 403 119Q520 125 600 107V200H0Z" />
      <Path fill={`url(#${id}bloom)`} d="M0 111Q104 126 252 115Q170 132 0 148ZM0 161Q153 140 259 115Q183 151 0 198ZM0 200Q148 182 267 115Q201 166 103 200ZM122 200Q204 168 277 115Q241 155 192 200ZM217 200Q235 177 288 115Q261 171 295 200ZM320 200Q270 157 310 114Q298 156 406 200ZM421 200Q301 141 321 114Q334 150 503 200ZM526 200Q344 142 334 114Q374 142 600 182V200ZM600 170Q393 138 345 114Q486 133 600 118Z" />
      <Path fill="#BB74F4" d="M0 119Q145 127 252 115Q137 133 0 130ZM0 162Q144 146 259 115Q164 146 0 173ZM35 200Q175 172 267 115Q177 181 73 200ZM149 200Q238 153 277 115Q244 158 175 200ZM234 200Q245 166 288 115Q256 162 257 200ZM321 200Q273 155 310 114Q281 160 343 200ZM424 200Q321 154 321 114Q329 154 458 200ZM548 200Q392 156 334 114Q414 157 593 200ZM600 152Q445 137 345 114Q485 132 600 136Z" />
      <Path fill="#FFC3EE" d="M35 145Q125 140 199 127Q120 142 35 145M111 182Q195 158 255 121Q189 165 111 182M207 161Q256 135 274 116Q247 143 207 161M248 167Q271 130 288 115L272 135ZM293 149Q292 125 310 114Q297 131 293 149M321 114Q322 139 372 166Q325 137 321 114M363 130Q403 146 456 158Q408 144 363 130" />
      <LavenderSprigs transform="translate(76 193) rotate(12) scale(1.25)" />
      <LavenderSprigs transform="translate(177 182) rotate(15) scale(0.68)" />
      <LavenderSprigs transform="translate(248 197) rotate(-10)" />
      <LavenderSprigs transform="translate(319 180) rotate(-16) scale(0.58)" />
      <LavenderSprigs transform="translate(373 205) rotate(-22) scale(1.36)" />
      <LavenderSprigs transform="translate(451 190) scale(0.83)" />
      <LavenderSprigs transform="translate(547 161) scale(0.7)" />
    </>
  );
}

function Anemonefish({ transform }: { transform: string }) {
  return (
    <G transform={transform}>
      <Path fill="#192956" d="M-28 4Q-40 -12 -20 -17Q-8 -36 6 -26Q29 -24 33 -10L11 20Q-1 32 -16 19L-28 15L-33 8Q-59 29 -56 1Q-56 -27 -31 -8Z" />
      <Path fill="#F55326" d="M-32 4Q-54 20 -53 0Q-53 -19 -32 -4ZM-24 -13Q-4 -32 6 -23Q27 -22 28 -9L10 15Q-2 30 -14 15Z" />
      <Path fill="#FF852F" d="M-34 -4Q-10 -21 5 -20Q36 -21 43 1Q39 19 9 21Q-10 21 -34 5Z" />
      <Path fill="#FB512D" d="M-33 1Q13 17 43 1Q38 18 9 21Q-11 20 -33 5Z" />
      <Path fill="#FFFAE4" stroke="#1B2548" strokeWidth={2}
        d="M-34 -5L-28 -9Q-25 1 -28 10L-34 6ZM-12 -17Q-5 -21 1 -20Q-3 -9 4 -2Q-4 9 1 21L-12 18Q-17 -7 -12 -17ZM16 -20L27 -16Q12 5 26 18L14 21Q2 3 16 -20Z" />
      <Path fill="#FFAD30" stroke="#1B2548" strokeWidth={2} d="M13 3Q3 -4 -4 1Q-3 15 12 11" />
      <Circle cx={31} cy={-3} r={4.8} fill="#FDD079" />
      <Circle cx={31} cy={-3} r={3.4} fill="#131933" />
      <Circle cx={32} cy={-4} r={1.3} fill="#FFFFFF" />
    </G>
  );
}

function FanCoral({ transform, color }: { transform: string; color: string }) {
  return (
    <G transform={transform} fill="none" stroke={color} strokeLinecap="round">
      <Path strokeWidth={9} d="M0 0Q-4 -19 4 -34Q13 -48 6 -68M0 -16Q-24 -22 -24 -42M4 -30Q27 -32 33 -56" />
      <Path strokeWidth={5} d="M-17 -27Q-38 -25 -41 -42M-32 -29L-36 -54M-22 -39Q-10 -45 -15 -57M-22 -39L-27 -61M8 -45Q-9 -58 -5 -72M6 -57Q24 -65 20 -80M14 -62L16 -75M24 -39Q17 -43 21 -55M28 -44Q49 -45 43 -60M33 -56L31 -69M-1 -10Q25 -8 36 -25L38 -32M23 -16L24 -24" />
    </G>
  );
}

function Bubbles({ transform }: { transform: string }) {
  return (
    <G transform={transform} stroke="#CAFFFD" strokeWidth={1.4} fill="none">
      <Circle cx={0} cy={0} r={5.4} />
      <Circle cx={9} cy={-19} r={3.7} />
      <Circle cx={2} cy={-34} r={1.9} />
      <Path d="M-3 0Q-3 -3 0 -3M7 -19L9 -21" />
    </G>
  );
}

export function Reef({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'sea'} colors={['#29F0E0', '#12B7D7', '#0860AC', '#0E235A']} />
        <Vertical id={id + 'sand'} colors={['#59D9D6', '#137AB6']} />
      </Defs>
      <Rect width={600} height={200} fill={`url(#${id}sea)`} />
      <Path fill="#F4FFC3" opacity={0.19} d="M158 0H198L42 177ZM205 0H227L129 138ZM309 0H368L205 177ZM389 0H406L242 168ZM464 0H474L373 150ZM484 0H538L419 168Z" />
      <Path fill="#A7FFF0" d="M0 0H600V3L496 12L467 8L433 17L361 8L279 20L238 11L195 15L126 7L70 11L0 7ZM183 20L231 17L213 23ZM312 22L360 15L407 20L354 19ZM412 25L474 17L449 23L490 27L459 29ZM114 14L159 19L106 18Z" />
      <Path fill="#047598" opacity={0.65} d="M90 64L107 70Q121 58 135 70Q126 81 107 74L90 81L94 72ZM127 51L139 56Q152 46 163 57Q150 66 139 59L127 64L130 58ZM144 76L155 79Q169 70 177 79Q168 87 155 82L144 86L146 80ZM346 47L359 52Q375 40 389 53Q376 63 359 56L346 62L350 55ZM382 32L393 36Q405 27 417 37Q406 46 393 39L382 43L385 37ZM392 67L402 70Q413 60 426 70Q420 79 402 73L392 78L394 72ZM421 46L434 50Q445 40 457 50Q448 59 434 53L421 58L425 52Z" />

      {/* Receding reef walls and a sunlit channel. */}
      <Path fill="#075F90" d="M0 32Q73 36 83 88Q128 69 152 116Q202 111 206 154L267 170H0ZM340 161Q378 120 413 134Q437 91 470 118Q494 39 540 66Q557 33 600 37V200H340Z" />
      <FanCoral transform="translate(156 168) scale(1.14)" color="#158BA5" />
      <FanCoral transform="translate(451 164) scale(-1.08 1.08)" color="#0B748E" />
      <Path fill={`url(#${id}sand)`} d="M0 179Q165 179 287 151Q410 128 600 169V200H0Z" />
      <Path fill="#AEFFEB" opacity={0.65} d="M253 166L333 154L367 157L329 158ZM241 176L305 169L274 176ZM322 169L428 165L376 172ZM264 193L330 181L310 187Z" />
      <Path fill="#083559" d="M0 53Q65 49 74 107Q119 101 133 141Q186 140 196 174Q235 148 260 200H0ZM347 200Q370 154 404 161Q421 130 465 140Q473 96 508 103Q508 74 537 87Q550 48 600 43V200Z" />
      <FanCoral transform="translate(98 185) scale(1.65)" color="#FC6973" />
      <FanCoral transform="translate(189 185) scale(0.83)" color="#FFA265" />
      <FanCoral transform="translate(422 179) scale(-1.04 1.04)" color="#FF9771" />
      <FanCoral transform="translate(519 186) scale(1.64)" color="#F6406B" />

      <Anemonefish transform="translate(310 95) rotate(-8) scale(1.12)" />
      <Anemonefish transform="translate(233 58) rotate(8) scale(0.63)" />
      <Anemonefish transform="translate(241 131) rotate(-17) scale(0.48)" />
      <Bubbles transform="translate(367 83) scale(0.84)" />
      <Bubbles transform="translate(272 53) scale(0.6)" />
      <Bubbles transform="translate(146 104)" />
      <Bubbles transform="translate(466 119) scale(0.8)" />
      <Bubbles transform="translate(339 152) scale(0.6)" />

      <Path fill="#03244E" d="M0 86Q58 78 47 155Q109 136 129 173Q189 134 211 186Q251 169 292 200H0ZM317 200Q345 163 378 184Q421 137 462 164Q516 116 552 150Q564 99 600 104V200Z" />
      <FanCoral transform="translate(151 209) rotate(-14) scale(0.79)" color="#EB4668" />
      <FanCoral transform="translate(382 204) rotate(-16) scale(0.77)" color="#FA5965" />
      <Path fill="#31E5B3" d="M57 200Q24 175 33 120Q55 144 59 182Q58 129 80 119Q64 168 67 190Q78 150 110 145Q79 175 74 200ZM197 200Q163 161 169 141Q189 148 201 186Q186 146 207 129Q201 167 209 193Q227 152 253 150Q233 162 223 200ZM432 200Q429 159 403 141Q435 147 443 182Q433 141 452 120Q450 149 451 183Q461 134 484 130Q465 157 462 200ZM524 200Q508 166 480 155Q519 157 526 174Q522 137 536 125Q531 157 539 185Q549 147 584 125Q556 167 550 200Z" />
    </>
  );
}

function SnowFir({ transform }: { transform: string }) {
  return (
    <G transform={transform}>
      <Path fill="#113966" d="M-3 4V-8L-27 -5L-14 -26L-22 -24L-10 -44L-16 -41L-7 -61L-10 -59L0 -87L10 -59L7 -61L16 -41L10 -44L22 -24L14 -26L27 -5L3 -8V4Z" />
      <Path fill="#7AB6DC" d="M0 -87L10 -59L3 -65L5 -53L-10 -59ZM-6 -59L6 -62L16 -41L3 -46L-5 -38L-16 -41ZM-10 -39L2 -48L12 -41L22 -24L8 -27L-6 -20L-22 -24ZM-14 -23L0 -30L17 -24L27 -5L13 -9L3 -5L-7 -10L-27 -5Z" />
      <Path fill="#FBFFFF" d="M0 -87L2 -68L-3 -69L-2 -64L-10 -59ZM-6 -60L-2 -58L0 -51L-6 -52L-5 -48L-16 -41ZM-11 -42L-2 -40L1 -34L-11 -34L-9 -30L-22 -24ZM-15 -24L-4 -21L-1 -14L-13 -16L-27 -5Z" />
    </G>
  );
}

function Gondola() {
  return (
    <G transform="translate(300 53)">
      <Path fill="#102E4E" d="M-16 -7L17 1L15 7L4 5L-1 14L6 29H17V36H-16V29H0L-8 14L-2 3L-16 -1Z" />
      <Path fill="#7BAABE" d="M-14 -7L16 1L15 3L-14 -4ZM-5 14L-1 6L-3 15L2 26Z" />
      <Circle cx={-10} cy={-4} r={4.8} fill="#132C4C" />
      <Circle cx={10} cy={1} r={4.8} fill="#132C4C" />
      <Path fill="#902643" d="M-36 41L-27 31H22L37 39Q44 64 31 81L19 86H-18L-36 78Q-41 62 -36 41Z" />
      <Path fill="#EC2541" d="M-35 40L-27 33H25L36 40Q42 60 31 77L18 82H-19L-35 74Q-41 60 -35 40Z" />
      <Path fill="#FF644C" d="M-35 40L-27 33H24L17 39H-29L-30 67L-20 75L-19 82L-35 74Q-41 60 -35 40Z" />
      <Path fill="#172849" d="M-30 35L-23 30H21L31 35ZM-32 43H-15V62L-35 60ZM-12 43H3V63H-12ZM6 43H21V63H6ZM25 43H32L35 60L25 62Z" />
      <Path fill="#6FD7F0" d="M-31 44H-17V52L-22 48L-26 53L-33 57ZM-10 44H1V56L-4 51L-10 55ZM8 44H19V54L13 50L8 57ZM26 44H31L33 53L26 55Z" />
      <Path fill="#FFF6E7" d="M-24 30H22L26 32H-28ZM-36 64L-13 67H21L36 64L35 68L21 71H-13L-35 68Z" />
      <Path fill="#FFFFFF" opacity={0.65} d="M-26 44H-22L-33 56L-32 50ZM-3 44H1L-10 56V51ZM14 44H18L8 55V50Z" />
    </G>
  );
}

export function Alpine({ id }: SceneProps) {
  return (
    <>
      <Defs>
        <Vertical id={id + 'sky'} colors={['#2778D0', '#72D3FC', '#E9FFFF']} />
        <Vertical id={id + 'ice'} colors={['#F2FFFF', '#CDEAFF', '#8CC7ED']} />
        <Vertical id={id + 'valley'} colors={['#468DC7', '#1E467F']} />
      </Defs>
      <Rect width={600} height={200} fill={`url(#${id}sky)`} />
      <Sun id={id} x={361} y={44} radius={22} />
      <Path fill="#EBFFFF" opacity={0.87} d="M33 49L69 43Q85 23 105 32Q134 10 150 32Q178 28 183 44L225 47ZM154 57L221 51L244 55ZM370 40L419 36Q447 11 493 30Q506 25 517 32L561 35L482 40ZM354 55L447 48L412 55Z" />
      {/* Three overlapping ridges, with shadow falling into the valley. */}
      <Path fill="#A6D7F6" d="M0 83L99 39L188 108L234 65L263 85L298 57L338 91L360 74L382 90L428 42L441 54L491 29L600 96V174H0Z" />
      <Path fill="#E8FAFF" d="M267 84L298 57L324 82L304 73L313 91L295 75L284 83L287 74ZM404 67L428 42L445 59L427 52L432 65L425 59L417 69L419 58Z" />
      <Path fill={`url(#${id}ice)`} d="M0 98L77 68L85 76L119 43L162 86L194 59L203 63L233 22L247 37L255 39L275 69L284 70L325 112L335 111L368 91L402 54L413 64L423 61L460 109L515 54L537 78L569 45L600 72V191H0Z" />
      <Path fill="#5396D1" d="M77 68L87 85L112 113L79 94L68 116ZM119 43L162 86L174 112L132 76L117 90L129 66ZM194 59L201 79L190 98L210 88L219 126L160 135L185 95L191 73L154 96ZM233 22L247 37L255 39L275 69L284 70L325 112L342 139L261 123L227 70L238 57L229 55L235 42ZM402 54L413 64L423 61L460 109L468 142L412 127L399 104L407 89L399 80ZM515 54L537 78L545 123L507 102L524 96Z" />
      <Path fill="#2A689E" d="M240 42L259 59L246 55L282 100L263 87L278 113L228 70L239 58L231 55ZM409 74L432 90L417 84L447 126L403 104L413 97L404 89Z" />
      <Path fill="#FFFFFF" d="M191 87L233 22L221 54L225 61L192 109L209 72ZM233 22L247 37L255 39L269 61L249 47L248 52L241 41L234 39ZM163 88L194 59L188 74L177 77ZM257 76L279 82L307 110L268 87L282 107ZM365 99L402 54L389 85L392 88L354 121L372 94ZM402 54L413 64L423 61L440 83L421 70L420 75Z" />
      <Path fill={`url(#${id}valley)`} d="M0 49Q74 80 128 117L179 104Q255 144 321 149Q396 111 462 110L498 84L543 70L600 35V200H0Z" />
      <Path fill="#8EC8EF" d="M43 80Q192 111 265 148Q202 130 129 130ZM340 155Q401 114 508 109Q412 129 375 156Z" />
      <Path fill="#F8FEFF" d="M0 86Q101 98 179 140Q279 146 335 171Q417 130 600 89V200H0Z" />
      <Path fill="#AEDBFA" d="M0 105L189 148Q268 149 332 172Q260 159 209 159Q262 170 279 200H0ZM189 200Q441 130 569 123L600 200Z" />
      <Path fill="#FFFFFF" d="M273 200Q460 127 600 132V200ZM80 148Q222 149 315 184L292 191Z" />

      <Path d="M0 -25L600 131" fill="none" stroke="#142E50" strokeWidth={2.8} />
      <Gondola />
      <SnowFir transform="translate(217 171) scale(0.57)" />
      <SnowFir transform="translate(180 172) scale(1.03)" />
      <SnowFir transform="translate(403 172) scale(0.72)" />
      <SnowFir transform="translate(454 162) scale(1.15)" />
      <Path fill="#639FD4" d="M0 110Q173 140 288 200H0ZM329 200Q416 141 600 115V200Z" />
      <Path fill="#ECFBFF" d="M0 110Q173 140 288 200Q117 154 0 143ZM329 200Q416 141 600 115V151Q425 158 329 200Z" />
      <SnowFir transform="translate(108 189) scale(1.83)" />
      <SnowFir transform="translate(143 192) scale(0.81)" />
      <SnowFir transform="translate(495 186) scale(1.68)" />
      <SnowFir transform="translate(385 196) scale(0.52)" />
      <Path fill="#FFFFFF" d="M0 166Q82 153 194 200H0ZM360 200Q441 172 600 177V200Z" />
    </>
  );
}
