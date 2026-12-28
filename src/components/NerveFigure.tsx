/** Uch shoxli nervning sxemasi: yuzdagi uch tarmoq. Rasm fayli emas, shuning uchun darhol chiziladi. */
export default function NerveFigure({ labels, title }: { labels: [string, string][]; title: string }) {
  return (
    <svg className="nerve" viewBox="-160 18 570 552" role="img" aria-label={title}>
      <defs>
        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3f9a7d" />
          <stop offset="1" stopColor="#1c6650" />
        </linearGradient>
        <clipPath id="head"><path id="headPath" d={HEAD} /></clipPath>
      </defs>
      <path d={HEAD} fill="url(#skin)" />
      <g clipPath="url(#head)">
        <path d="M330 20C420 90 440 210 400 300 372 372 380 470 450 570H540V0Z" fill="#134d3c" opacity=".55" />
        <path d="M196 474C262 462 318 420 340 352 344 430 330 510 340 570H180Z" fill="#134d3c" opacity=".5" />
      </g>
      <path d="M322 262c22-22 54-6 48 28-4 26-22 30-26 50-4 16-24 14-26-4" fill="none" stroke="#0f4032" strokeWidth="7" strokeLinecap="round" opacity=".7" />
      <path d="M100 246c14-10 30-10 42-2" fill="none" stroke="#0f4032" strokeWidth="7" strokeLinecap="round" opacity=".7" />
      <g fill="none" stroke="#ffb59f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path className="b" d="M284 270C246 236 206 214 158 204M206 219C186 192 160 170 124 158M180 209C152 206 128 208 106 216" />
        <path className="b" d="M284 270C240 272 206 282 172 298M208 281C180 272 156 270 132 276M172 298C146 306 124 316 106 330M172 298C160 312 146 336 122 350" />
        <path className="b" d="M284 270C276 320 252 362 214 392M264 332C232 340 200 344 172 366M214 392C186 414 156 424 126 428M214 392C190 396 164 392 136 398" />
      </g>
      <circle cx="284" cy="270" r="15" fill="#ff7a59" />
      <circle className="pulse" cx="284" cy="270" r="15" fill="none" stroke="#ff7a59" strokeWidth="4" />
      {[[124, 158], [106, 330], [126, 428]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="9" fill="#ff7a59" />
      ))}
      {labels.map(([a, b], i) => {
        const [x, y] = [[52, 158], [20, 330], [68, 428]][i];
        return (
          <g key={a}>
            <path d={`M${x + 10} ${y}H${[112, 94, 114][i]}`} stroke="#ffb59f" strokeWidth="2" />
            <text x={x} y={y} textAnchor="end" fill="#fff" fontSize="27" fontWeight="600">
              <tspan x={x} dy="-4">{a}</tspan>
              <tspan x={x} dy="30">{b}</tspan>
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const HEAD =
  "M196 570C204 528 200 500 186 480 156 484 124 480 110 462 98 448 102 432 106 420 108 410 99 406 97 398 95 390 86 388 86 380 86 373 93 371 95 367 86 363 80 356 84 346 87 338 91 334 88 328 72 327 50 322 50 308 50 296 72 272 82 250 87 238 80 228 80 212 78 118 146 34 262 34 378 34 442 118 438 216 436 290 402 330 394 384 390 442 410 510 452 570Z";
