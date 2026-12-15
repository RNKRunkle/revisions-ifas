/* Planche d'anatomie : vue frontale, coupe sagittale, coupes transversales, détail animé du cœur.
   Technique de planche d'atlas : trait d'encre, lavis translucide, hachures sur les ombres. */
(function(){
const INK='#3b3632',BONE='#efe7d6',CART='#dfe6e8';
const ART='#c4323b',VEN='#3e5fb4';
/* chemin rempli + ombre hachurée */
const P=(d,f,o={})=>`<path d="${d}" fill="${f}" stroke="${o.s||INK}" stroke-width="${o.w||1}" stroke-linejoin="round"${o.op?` fill-opacity="${o.op}"`:''}${o.a?' '+o.a:''}/>`+(o.h===false?'':`<path d="${d}" fill="url(#hx)" mask="url(#shade)" pointer-events="none"/>`);
const L=(d,c,w,a='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
/* os : contour d'encre puis os */
const B=(d,w)=>L(d,INK,w+1.6)+L(d,BONE,w);
const MIR='transform="matrix(-1 0 0 1 400 0)"',both=h=>h+`<g ${MIR}>${h}</g>`;

const defs=`<defs>
<pattern id="hx" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1="0" y1="0" x2="0" y2="3.2" stroke="${INK}" stroke-width=".55" opacity=".7"/></pattern>
<linearGradient id="shadeG" x1=".1" y1="0" x2=".95" y2="1"><stop offset=".45" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
<mask id="shade" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#shadeG)"/></mask>
<linearGradient id="skinW" x1="0" x2="1"><stop offset="0" stop-color="#e7b99c"/><stop offset=".25" stop-color="#f6dccb"/><stop offset=".75" stop-color="#f6dccb"/><stop offset="1" stop-color="#e7b99c"/></linearGradient>
<radialGradient id="cut" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#f4e1d6"/><stop offset="1" stop-color="#e6c3b0"/></radialGradient>
</defs>`;

/* ================= VUE FRONTALE ================= */
const HALF='M200 124 C193 126 186 126 182 123 L181 150 C177 162 158 166 136 168 C120 170 108 176 102 190 C94 206 92 226 92 250 C90 280 86 306 84 330 C82 360 78 392 74 420 C72 436 70 448 70 456 C64 470 60 488 62 504 C64 516 72 522 78 518 C84 510 86 498 88 488 C90 476 92 466 90 456 C94 430 100 400 104 372 C108 352 110 336 112 320 C116 296 118 270 120 246 C122 238 124 234 126 232 C128 262 132 296 138 330 C140 352 134 384 130 412 C126 440 126 466 130 492 C136 550 142 600 144 640 C144 662 140 690 140 712 C142 760 150 800 154 832 C154 846 146 858 140 866 C140 872 150 874 176 872 C186 870 190 866 186 858 C182 846 180 832 182 820 C186 780 188 740 186 712 C186 690 184 668 186 646 C190 600 194 540 196 494 C197 486 199 480 200 478 Z';
const HEAD='M200 18 C226 18 243 37 243 65 C243 86 238 101 230 111 C222 121 211 127 200 127 C189 127 178 121 170 111 C162 101 157 86 157 65 C157 37 174 18 200 18 Z';
const peau=`<g fill="url(#skinW)" fill-opacity=".62" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round">
<path d="${HALF}"/><path d="${HALF}" ${MIR}/><path d="${HEAD}"/>
<path d="M157 62 C150 60 148 70 150 80 C152 90 156 94 159 92 Z M243 62 C250 60 252 70 250 80 C248 90 244 94 241 92 Z"/></g>
<path d="M181 150 C190 156 210 156 219 150" fill="none" stroke="${INK}" stroke-width=".7" opacity=".5"/>
<g fill="none" stroke="${INK}" stroke-width=".7" opacity=".45" stroke-linecap="round">
<path d="M200 352 v4 M170 250 q6 4 12 0 M218 250 q6 4 12 0 M150 652 q10 -6 20 2 M230 654 q10 -8 20 -2 M74 500 l-3 14 M80 502 l0 16 M326 500 l3 14 M320 502 l0 16"/></g>`;

/* squelette */
let ribs='';
for(let i=0;i<12;i++){const y=178+i*12.6,lat=127+Math.abs(i-5)*1.8,fl=i>9,low=i>6&&!fl;
 const front=low?`M${182-(i-7)*12} ${y+24} C${170-(i-7)*10} ${y+22} 152 ${y+18} ${lat} ${y+16}`:`M194 ${y} C178 ${y-4} 152 ${y-2} ${lat} ${y+14}`;
 const rib=fl?`M${lat+2} ${y+14} C${lat-3} ${y+20} ${lat-2} ${y+28} ${lat+6} ${y+34}`:`M${lat} ${y+14} C${lat-6} ${y+24} ${lat-6} ${y+36} ${lat} ${y+44}`;
 if(!fl)ribs+=L(front,INK,4.4,'opacity=".55"')+L(front,i<7?CART:BONE,3);
 ribs+=L(rib,INK,4.4,'opacity=".55"')+L(rib,BONE,3);}
const costal=L('M196 284 C186 300 170 318 150 336 C144 340 140 344 138 348',INK,4.6,'opacity=".5"')+L('M196 284 C186 300 170 318 150 336 C144 340 140 344 138 348',CART,3);
const spine=(()=>{let s='';const seg=[[7,110,8.8,7,14],[12,172,15,12,17],[5,354,19.6,16,22]];
 for(const[n,y0,st,h,w]of seg)for(let k=0;k<n;k++)s+=`<rect x="${200-w/2}" y="${(y0+k*st).toFixed(1)}" width="${w}" height="${h}" rx="2.5" fill="${BONE}" stroke="${INK}" stroke-width=".8"/>`;
 return `<g opacity=".55">${s}</g>`})();
const sq=both(
 B('M196 172 C182 168 170 175 152 171 C140 168 128 167 118 171',5)+
 `<circle cx="113" cy="186" r="9.5" fill="${BONE}" stroke="${INK}" stroke-width="1"/>`+
 `<g data-organ="humerus">${B('M110 194 C106 240 102 290 100 326',8.5)}</g>`+
 `<ellipse cx="99" cy="332" rx="8" ry="6" fill="${BONE}" stroke="${INK}" stroke-width="1"/>`+
 B('M96 338 C92 380 86 420 80 452',4.2)+B('M104 338 C100 380 94 420 90 454',4.2)+
 `<path d="M72 460 l-4 36 M78 462 l-2 44 M84 462 l0 44 M90 460 l2 34" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>`+
 `<g data-organ="femur"><circle cx="164" cy="474" r="10" fill="${BONE}" stroke="${INK}" stroke-width="1"/>${B('M168 482 C176 510 176 560 172 636',11)}</g>`+
 `<ellipse cx="174" cy="652" rx="9" ry="10" fill="${BONE}" stroke="${INK}" stroke-width="1"/>`+
 B('M168 664 C168 720 166 780 166 826',8)+B('M150 668 C150 720 152 780 156 826',3.6)+
 `<path d="M150 846 l-6 20 M160 846 l-2 22 M170 846 l2 22" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>`
)+`<g data-organ="sternum"><path d="M200 176 L200 282" fill="none" stroke="#000" stroke-opacity="0" stroke-width="16" pointer-events="stroke"/>${P('M192 176 C192 172 208 172 208 176 L207 198 L205 202 L206 268 C206 274 203 280 200 284 C197 280 194 274 194 268 L195 202 L193 198 Z',BONE,{w:1,h:false})}</g>`+
`<g data-organ="bassin">${P('M200 452 C186 446 168 432 146 430 C132 430 126 446 128 462 C130 478 140 490 152 498 C164 506 172 514 178 526 L190 532 C194 526 200 524 200 524 C200 524 206 526 210 532 L222 526 C228 514 236 506 248 498 C260 490 270 478 272 462 C274 446 268 430 254 430 C232 432 214 446 200 452 Z',BONE,{w:1})}
${P('M186 456 C190 470 196 486 200 490 C204 486 210 470 214 456 C208 452 192 452 186 456 Z',BONE,{w:.9,h:false})}
<ellipse cx="178" cy="506" rx="8" ry="10" fill="#e3d7bd" stroke="${INK}" stroke-width=".8"/><ellipse cx="222" cy="506" rx="8" ry="10" fill="#e3d7bd" stroke="${INK}" stroke-width=".8"/></g>`;
const loco=spine+sq;
const ribsG=both(ribs+costal);

/* vaisseaux (moitié gauche + miroir, puis tronc) */
const artH=['M200 232 C186 214 160 196 132 194 C118 194 112 206 108 230 C104 270 100 300 100 330 C96 370 90 410 84 456','M196 214 C192 190 188 160 186 126 C186 110 184 96 182 86','M200 452 C190 468 178 482 172 500 C168 540 170 590 168 640 C166 700 162 760 160 830'];
const venH=['M196 236 C180 220 156 204 128 202 C114 204 108 218 104 236 C98 276 94 306 92 336 C88 376 82 418 76 456','M194 220 C190 196 186 166 184 130 C182 112 178 98 174 88','M196 456 C186 472 174 488 168 506 C162 550 164 600 162 650 C160 708 156 770 152 832'];
const vp=(a,c,w,cl='')=>a.map(d=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" ${cl}/>`).join('');
const vess=both(vp(venH,VEN,2.6)+vp(artH,ART,2.8)+vp(artH,'#ffd6d6',1.1,'class="flow"')+vp(venH,'#d6e0ff',1,'class="flow v"'))+
 `<g data-organ="aorte"><path d="M206 232 C206 300 206 380 204 452" fill="none" stroke="#000" stroke-opacity="0" stroke-width="16" pointer-events="stroke"/>${L('M206 232 C206 300 206 380 204 452',INK,6.4,'opacity=".6"')+L('M206 232 C206 300 206 380 204 452',ART,5)+L('M206 232 C206 300 206 380 204 452','#ffd6d6',1.4,'class="flow"')}</g>`+
 L('M192 452 C194 400 194 330 192 270',INK,6.4,'opacity=".5"')+L('M192 452 C194 400 194 330 192 270',VEN,5)+L('M192 452 C194 400 194 330 192 270','#d6e0ff',1.3,'class="flow v"');

/* nerfs */
const nerfH=['M196 200 C176 196 140 196 120 206 C108 240 104 290 102 330 C98 380 90 420 82 460','M198 470 C188 500 180 540 178 580 C176 640 172 700 168 770 C166 810 166 840 166 856','M198 420 C186 428 170 430 156 428'];
const nerf=`<path d="M200 118 L200 380" stroke="${INK}" stroke-width="5.4" stroke-linecap="round" opacity=".45"/><path class="imp" d="M200 118 L200 380" stroke="#e9c44d" stroke-width="3.6" stroke-linecap="round"/>`+
 both(vp(nerfH,'#dcb43a',1.6)+vp(nerfH,'#fff6c9',1.2,'class="imp"'));

/* poumons */
const lungR='M190 196 C178 186 160 188 148 204 C134 224 126 258 124 296 C124 310 126 320 130 326 C150 318 172 312 194 314 C192 290 194 256 196 230 C196 214 194 204 190 196 Z';
const lungL='M210 196 C222 186 240 188 252 204 C266 224 274 258 276 296 C276 312 274 322 270 328 C262 326 256 322 252 316 C252 298 246 282 234 274 C222 268 214 258 212 244 C210 228 210 212 210 196 Z';
const resp=`<g data-organ="trachee"><path d="M200 132 L200 222" fill="none" stroke="#000" stroke-opacity="0" stroke-width="18" pointer-events="stroke"/>${P('M195 132 L205 132 L205 222 C205 226 195 226 195 222 Z','#efe0cf',{w:.9,h:false})}
<path d="M195 140h10M195 148h10M195 156h10M195 164h10M195 172h10M195 180h10M195 188h10M195 196h10M195 204h10M195 212h10" stroke="${INK}" stroke-width=".6" opacity=".5"/>
${L('M200 218 C192 223 184 228 176 234 M200 218 C208 223 216 228 224 234',INK,6,'opacity=".55"')+L('M200 218 C192 223 184 228 176 234 M200 218 C208 223 216 228 224 234','#efe0cf',4.4)}</g>
<g id="lungs" data-organ="poumons"><g transform="matrix(1 0 0 1.138 0 -55.9)">${P(lungR,'#eaa9a9',{op:.85})}${P(lungL,'#eaa9a9',{op:.85})}
<g fill="none" stroke="${INK}" stroke-width=".8" opacity=".6"><path d="M128 266 C148 262 170 256 194 250 M132 300 C150 284 170 270 192 262"/><path d="M272 270 C252 274 234 282 216 290"/></g>
<g fill="none" stroke="#b56a70" stroke-width=".6" opacity=".7"><path d="M176 244 C168 252 160 262 150 272 M176 244 C170 262 166 282 160 300 M224 244 C232 252 240 262 250 272 M224 244 C232 262 238 282 244 300"/></g></g></g>
<path id="diaph" d="M126 326 C142 292 170 288 196 310 C210 300 236 298 254 314 C264 322 270 328 274 332" fill="none" stroke="#b9675f" stroke-width="3" stroke-linecap="round" opacity=".75"/>
<path class="air" d="M200 134 L200 222 C190 230 182 238 176 246 M200 222 C210 230 218 238 224 246" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>`;

/* cœur (vue frontale) + détail animé */
const heartF=`<g id="heartF" data-organ="coeur" transform="translate(0 -32)">
${L('M188 246 L188 206',INK,8,'opacity=".55"')+L('M188 246 L188 206',VEN,6.4)}
${L('M204 252 C202 226 214 212 228 216 C238 220 240 232 236 244',INK,8,'opacity=".55"')+L('M204 252 C202 226 214 212 228 216 C238 220 240 232 236 244',ART,6.4)}
${L('M214 254 C218 240 226 236 234 236',INK,7,'opacity=".55"')+L('M214 254 C218 240 226 236 234 236','#7c6fc4',5.4)}
<g id="heart">${P('M182 262 C186 246 212 240 230 248 C246 256 252 276 248 296 C244 312 238 322 232 332 C220 326 204 316 194 304 C182 290 178 276 182 262 Z','#c64950')}
<path d="M218 250 C212 276 218 304 230 330" fill="none" stroke="#f1c3a8" stroke-width="1.6" opacity=".9"/><path d="M190 270 C200 268 210 270 216 274" fill="none" stroke="#f1c3a8" stroke-width="1" opacity=".7"/></g></g>`;

/* détail du cœur, coupe frontale (repère local 0-200 x 0-220) */
const HD=`<g id="heartDetail" transform="translate(167 164) scale(.46)" aria-hidden="true">
<g id="hdVessels">
${L('M150 44 C150 90 150 150 150 214',INK,15,'opacity=".6"')+L('M150 44 C150 90 150 150 150 214',ART,12)}
${L('M112 100 C108 60 112 30 132 24 C148 20 156 30 152 50',INK,17,'opacity=".6"')+L('M112 100 C108 60 112 30 132 24 C148 20 156 30 152 50',ART,14)}
${L('M104 6 L104 30 M122 2 L122 26 M138 4 L136 26',INK,7,'opacity=".6"')+L('M104 6 L104 30 M122 2 L122 26 M138 4 L136 26',ART,5)}
${L('M64 0 L66 76',INK,17,'opacity=".6"')+L('M64 0 L66 76',VEN,14)}
${L('M66 222 L68 156',INK,17,'opacity=".6"')+L('M66 222 L68 156',VEN,14)}
${L('M100 104 C100 80 112 62 130 58 C150 54 166 52 184 54',INK,15,'opacity=".6"')+L('M100 104 C100 80 112 62 130 58 C150 54 166 52 184 54','#5d72c9',12)}
${L('M120 60 C100 60 76 60 36 62',INK,11,'opacity=".6"')+L('M120 60 C100 60 76 60 36 62','#5d72c9',8.5)}
${L('M188 88 L146 96 M188 104 L148 104',INK,9,'opacity=".6"')+L('M188 88 L146 96 M188 104 L148 104','#d8606a',6.5)}
</g>
<g id="hdAtria">
<path d="M68 72 C46 74 34 96 36 122 C38 144 52 158 74 160 C90 160 100 150 100 132 C100 108 96 80 68 72 Z" fill="#b84a52" stroke="${INK}" stroke-width="1.6"/>
<path d="M68 82 C52 86 44 104 46 122 C48 140 60 150 74 150 C86 150 92 140 92 128 C92 108 88 88 68 82 Z" fill="#5b74bd"/>
<path d="M112 90 C122 80 146 80 156 90 C162 98 160 110 150 116 C140 120 122 120 112 114 C106 108 106 96 112 90 Z" fill="#b84a52" stroke="${INK}" stroke-width="1.6"/>
<path d="M118 94 C128 88 144 88 150 96 C154 102 150 110 142 112 C134 114 122 112 118 108 C114 104 114 98 118 94 Z" fill="#d6505a"/>
</g>
<g id="hdVent">
<path d="M76 150 C78 176 100 202 132 214 C142 218 152 216 158 208 C170 190 172 160 164 132 C160 120 152 114 140 116 C128 118 116 120 104 124 C92 128 80 136 76 150 Z" fill="#b84a52" stroke="${INK}" stroke-width="1.6"/>
<path d="M86 150 C90 172 104 190 122 198 C118 182 116 160 118 138 C108 138 94 142 86 150 Z" fill="#5b74bd"/>
<path d="M132 132 C144 128 154 134 156 150 C158 170 152 192 144 204 C136 198 132 186 130 170 C128 156 128 140 132 132 Z" fill="#d6505a"/>
<path d="M122 198 C118 182 116 160 118 138 L128 136 C126 156 128 176 136 200 Z" fill="#9c3a42" opacity=".9"/>
</g>
<g id="hdValves" stroke="#f6efe4" stroke-width="2.6" stroke-linecap="round">
<g class="avv" style="transform-origin:86px 150px"><path d="M80 148 L90 160"/></g><g class="avv" style="transform-origin:96px 146px"><path d="M100 146 L92 160"/></g>
<g class="avv" style="transform-origin:124px 116px"><path d="M120 116 L126 128"/></g><g class="avv" style="transform-origin:136px 116px"><path d="M140 116 L134 128"/></g>
<g class="slv" style="transform-origin:100px 108px"><path d="M94 108 L100 100 M106 108 L100 100"/></g>
<g class="slv" style="transform-origin:114px 104px"><path d="M108 104 L114 96 M120 104 L114 96"/></g>
</g>
<g fill="none" stroke-linecap="round" stroke-width="3.2" stroke-dasharray="1.5 9.5">
<path class="bf" stroke="#dfe7ff" d="M64 2 L66 100 C70 130 84 146 92 156 C104 176 116 190 120 192 C112 170 104 140 100 110 C100 84 110 64 130 58 C150 54 166 52 184 54"/>
<path class="bf" stroke="#dfe7ff" d="M66 220 L68 150"/>
<path class="bf" stroke="#ffe0e0" d="M188 96 L148 100 C134 104 130 116 132 132 C134 160 140 184 144 200 C136 170 126 140 116 112 C110 80 114 36 132 26 C148 20 154 32 152 50 L150 212"/>
</g>
<g class="hdl"><line x1="26" y1="16" x2="64" y2="36"/><circle cx="64" cy="36" r="2.4"/><text x="22" y="20" text-anchor="end">Veine cave<tspan x="22" dy="1.2em">supérieure</tspan></text><line x1="26" y1="104" x2="62" y2="116"/><circle cx="62" cy="116" r="2.4"/><text x="22" y="108" text-anchor="end">Oreillette<tspan x="22" dy="1.2em">droite</tspan></text><line x1="26" y1="154" x2="104" y2="176"/><circle cx="104" cy="176" r="2.4"/><text x="22" y="158" text-anchor="end">Ventricule<tspan x="22" dy="1.2em">droit</tspan></text><line x1="26" y1="202" x2="67" y2="200"/><circle cx="67" cy="200" r="2.4"/><text x="22" y="206" text-anchor="end">Veine cave<tspan x="22" dy="1.2em">inférieure</tspan></text><line x1="194" y1="10" x2="134" y2="26"/><circle cx="134" cy="26" r="2.4"/><text x="198" y="14" text-anchor="start">Aorte</text><line x1="194" y1="42" x2="176" y2="55"/><circle cx="176" cy="55" r="2.4"/><text x="198" y="46" text-anchor="start">Artère<tspan x="198" dy="1.2em">pulmonaire</tspan></text><line x1="194" y1="88" x2="184" y2="98"/><circle cx="184" cy="98" r="2.4"/><text x="198" y="92" text-anchor="start">Veines<tspan x="198" dy="1.2em">pulmonaires</tspan></text><line x1="194" y1="124" x2="140" y2="104"/><circle cx="140" cy="104" r="2.4"/><text x="198" y="128" text-anchor="start">Oreillette<tspan x="198" dy="1.2em">gauche</tspan></text><line x1="194" y1="176" x2="146" y2="172"/><circle cx="146" cy="172" r="2.4"/><text x="198" y="180" text-anchor="start">Ventricule<tspan x="198" dy="1.2em">gauche</tspan></text>
</g></g>`;

/* appareil digestif */
const LIVER='M128 328 C148 312 186 306 214 316 C230 320 244 326 248 336 C238 346 222 350 206 354 C186 362 166 376 146 380 C134 380 126 370 124 356 C122 344 124 334 128 328 Z';
const STOM='M226 318 C236 306 256 306 266 318 C276 334 276 356 268 372 C260 388 242 396 222 396 C212 396 204 392 200 386 C206 382 214 382 222 378 C238 370 246 360 246 348 C246 338 240 330 230 326 Z';
const SINT='M176 414 C188 404 200 420 213 411 C226 402 240 414 234 427 C228 439 210 430 196 435 C181 440 168 447 174 459 C180 471 200 460 214 464 C229 468 242 478 232 489 C222 499 202 488 188 492 C176 495 168 488 172 478';
const COLON='M154 476 C150 452 150 420 156 398 C160 390 170 388 186 394 C204 400 226 398 242 390 C252 386 256 392 256 404 C256 430 256 456 254 478 C252 492 240 500 226 502 C216 504 210 508 206 516';
const dig=`<g data-organ="foie">${P(LIVER,'#a85042')}<path d="M180 318 C176 336 178 352 186 362" fill="none" stroke="${INK}" stroke-width=".7" opacity=".5"/><ellipse cx="172" cy="376" rx="7" ry="10" fill="#7a9a52" stroke="${INK}" stroke-width=".8"/></g>
<g data-organ="estomac">${P(STOM,'#e6a88b')}<path d="M234 334 C248 340 256 356 250 372" fill="none" stroke="${INK}" stroke-width=".6" opacity=".5"/></g>
${L('M228 316 C224 290 216 262 206 232',INK,4.6,'opacity=".45"')+L('M228 316 C224 290 216 262 206 232','#e3a88e',3.2)}
<path d="M200 386 C188 384 180 390 180 400 C180 410 190 414 200 412" fill="none" stroke="${INK}" stroke-width="7.4" opacity=".5"/><path d="M200 386 C188 384 180 390 180 400 C180 410 190 414 200 412" fill="none" stroke="#e8b69a" stroke-width="5.8"/>
<g data-organ="colon"><path d="${COLON}" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round" opacity=".55"/><path d="${COLON}" fill="none" stroke="#d99b74" stroke-width="12" stroke-linecap="round"/><path d="${COLON}" fill="none" stroke="#b77a55" stroke-width="12" stroke-dasharray="1.2 7" opacity=".55"/></g>
<g data-organ="grele"><path d="${SINT}" fill="none" stroke="${INK}" stroke-width="13.5" stroke-linecap="round" opacity=".5"/><path id="sint" d="${SINT}" fill="none" stroke="#efbfa6" stroke-width="11.8" stroke-linecap="round"/><path class="peri" d="${SINT}" fill="none" stroke="#fff3ea" stroke-width="3" stroke-linecap="round"/></g>`;

/* glandes endocrines : thyroïde, pancréas, surrénales */
const adr=`<g transform="translate(23 -19)">${P('M142 368 C146 360 156 360 160 366 C156 370 148 372 142 368 Z','#d8a44c',{w:.8,h:false})}</g><g transform="translate(-23 -20)">${P('M240 358 C244 350 254 350 258 356 C254 362 246 362 240 358 Z','#d8a44c',{w:.8,h:false})}</g>`;
const endo=`<g data-organ="thyroide"><ellipse cx="200" cy="154" rx="24" ry="14" fill="#000" fill-opacity="0"/><g transform="matrix(.6 0 0 .7 80 46.2)">${P('M194 146 C186 142 180 148 182 156 C184 162 192 164 196 160 L204 160 C208 164 216 162 218 156 C220 148 214 142 206 146 Z','#c25e66',{w:1.4,h:false})}</g></g>
<g data-organ="pancreas">${P('M184 388 C196 380 220 382 240 370 C252 363 263 364 262 372 C260 380 248 385 230 390 C212 395 194 398 186 395 Z','#ebc27a')}<path class="ins" d="M214 396 C212 388 208 372 206 356" fill="none" stroke="#fff2c6" stroke-width="1.6" stroke-linecap="round"/></g>
`;

/* appareil urinaire */
const KID='M148 372 C138 372 132 386 134 402 C136 418 146 426 156 422 C162 418 160 410 156 404 C154 398 156 392 160 388 C162 380 156 372 148 372 Z';
const KIDL='M252 362 C262 362 268 376 266 392 C264 408 254 416 244 412 C238 408 240 400 244 394 C246 388 244 382 240 378 C238 370 244 362 252 362 Z';
const uri=`<g data-organ="reins"><g transform="translate(23 -19)">${P(KID,'#a2413c')}</g><g transform="translate(-23 -20)">${P(KIDL,'#a2413c')}</g></g>
<path d="M180 387 C182 420 186 466 192 506 M220 376 C218 420 214 466 208 506" fill="none" stroke="${INK}" stroke-width="3.4" opacity=".5"/><path d="M180 387 C182 420 186 466 192 506 M220 376 C218 420 214 466 208 506" fill="none" stroke="#e7c35e" stroke-width="2.2"/>
<path class="urf" d="M180 387 C182 420 186 466 192 506 M220 376 C218 420 214 466 208 506" fill="none" stroke="#fff7cf" stroke-width="1.4" stroke-linecap="round"/>
<g data-organ="vessie"><ellipse cx="200" cy="516" rx="24" ry="22" fill="#000" fill-opacity="0"/>${P('M186 504 C186 496 214 496 214 504 C218 516 214 530 200 532 C186 530 182 516 186 504 Z','#ecc964')}</g>`;

/* cerveau */
const brain=`<g data-organ="cerveau"><g transform="matrix(1 0 0 .73 0 3)">${P('M200 26 C178 22 162 36 160 56 C158 74 168 88 184 92 C190 93 196 92 200 89 C204 92 210 93 216 92 C232 88 242 74 240 56 C238 36 222 22 200 26 Z','#efc6cc',{w:1})}
<g fill="none" stroke="#9b5868" stroke-width="1" stroke-linecap="round" opacity=".75"><path d="M200 28 V89 M170 48 c8 -6 14 4 22 -2 M166 64 c8 -6 16 6 26 -2 M172 80 c8 -6 14 4 22 -2 M178 36 c6 4 12 -2 18 2 M230 48 c-8 -6 -14 4 -22 -2 M234 64 c-8 -6 -16 6 -26 -2 M228 80 c-8 -6 -14 4 -22 -2 M222 36 c-6 4 -12 -2 -18 2"/></g></g></g>
<path d="M162 58 C160 30 178 20 200 20 C222 20 240 30 238 58" fill="none" stroke="${BONE}" stroke-width="3" opacity=".9"/>
<g fill="none" stroke="${INK}" stroke-width=".8" opacity=".55"><ellipse cx="184" cy="78" rx="9" ry="7"/><ellipse cx="216" cy="78" rx="9" ry="7"/><path d="M196 92 l4 10 l4 -10 M178 110 C190 118 210 118 222 110"/></g>`;

/* perfusion (soins) */
const soins=`<g data-organ="perfusion"><path d="M400 108 V872 M372 872 H428 M380 112 H420" stroke="#8d99a8" stroke-width="3.4" stroke-linecap="round" fill="none"/>
<circle cx="375" cy="878" r="5" fill="#8d99a8"/><circle cx="425" cy="878" r="5" fill="#8d99a8"/>
<rect x="381" y="116" width="38" height="70" rx="9" fill="#f4fbff" stroke="${INK}" stroke-width="1"/><rect x="385" y="132" width="30" height="50" rx="6" fill="#bfe2f5"/>
<path d="M389 124h22" stroke="${INK}" stroke-width=".8" opacity=".6"/><rect x="395" y="190" width="10" height="24" rx="3" fill="#f4fbff" stroke="${INK}" stroke-width=".8"/>
<circle id="drop" cx="400" cy="195" r="2.2" fill="#5fb3e0"/>
<path d="M400 216 C400 300 360 330 340 390 C334 410 330 424 322 432" fill="none" stroke="#000" stroke-opacity="0" stroke-width="16"/>
<path d="M400 216 C400 300 360 330 340 390 C334 410 330 424 322 432" fill="none" stroke="#9cc7de" stroke-width="2.2"/>
<rect x="304" y="424" width="22" height="16" rx="3" fill="#ffffff" stroke="${INK}" stroke-width=".8"/><rect x="311" y="429" width="12" height="5" rx="2" fill="#f0a45e"/></g>`;

/* étiquettes frontales [x,y,texte,côté,lx,ly] */
const LF=[[184,44,'Cerveau','l',36,44],[206,154,'Thyroïde','r',300,146],[200,190,'Trachée','r',300,180],[146,270,'Poumon droit','l',36,250],[260,276,'Poumon gauche','r',300,228],[226,262,'Cœur','r',300,276],[150,350,'Foie','l',36,330],[258,350,'Estomac','r',300,334],[236,392,'Pancréas','r',300,384],[164,380,'Rein','l',36,398],[156,446,'Côlon','l',36,446],[214,468,'Intestin grêle','r',300,446],[200,516,'Vessie','r',300,520],[160,174,'Clavicule','l',36,170],[104,260,'Humérus','l',36,290],[172,580,'Fémur','l',36,580]];
const lbls=(id,arr,fs=13)=>`<g id="${id}" class="lbls" style="font-size:${fs}px">`+arr.map(([x,y,t,s,lx,ly])=>`<line x1="${x}" y1="${y}" x2="${s=='l'?lx+6:lx-6}" y2="${ly}"/><circle cx="${x}" cy="${y}" r="2.2"/><text class="lbl" x="${lx}" y="${ly+4}" text-anchor="${s=='l'?'end':'start'}">${t.includes('|')?t.split('|').map((p,i)=>`<tspan x="${lx}" dy="${i?'1.1em':'-.15em'}">${p}</tspan>`).join(''):t}</text>`).join('')+'</g>';

const SYS=(id,sid,label,body,extra='')=>`<g id="${id}" class="sys" data-id="${sid}" tabindex="0" role="button" aria-label="${label}"${extra}>${body}</g>`;
const front=`<g id="v-front" class="view">
<ellipse cx="260" cy="882" rx="150" ry="8" fill="${INK}" opacity=".12"/>
<g transform="translate(60 0)" id="body">
${SYS('g-peau','peau','La peau',peau)}
${SYS('g-loco','locomoteur','Os et articulations',loco)}
<g id="g-nerf" class="sys" data-id="nerveux" aria-label="Moelle épinière et nerfs">${nerf}</g>
${SYS('g-resp','respiratoire','Poumons et trachée',resp)}
<g id="g-vess" class="sys" data-id="cardio" aria-label="Vaisseaux sanguins">${vess}</g>
${SYS('g-uri','urinaire','Reins et vessie',uri)}
<g id="g-adr" class="sys nohit" data-for="endocrinien" aria-hidden="true">${adr}</g>
${SYS('g-dig','digestif','Appareil digestif',dig)}
<g id="g-kidghost" class="sys nohit" data-for="urinaire" aria-hidden="true"><g transform="translate(23 -19)"><path d="${KID}" fill="none" stroke="#8e3530" stroke-width="1.3" stroke-dasharray="3.5 3"/></g><g transform="translate(-23 -20)"><path d="${KIDL}" fill="none" stroke="#8e3530" stroke-width="1.3" stroke-dasharray="3.5 3"/></g></g>
${SYS('g-endo','endocrinien','Glandes endocrines : thyroïde, pancréas, surrénales',endo)}
${SYS('g-heart','cardio','Cœur',heartF+HD)}
<g id="g-ribs" class="sys nohit" data-for="locomoteur">${ribsG}</g>
${SYS('g-brain','nerveux','Cerveau',brain)}
${SYS('g-soins','soins','Perfusion et soins',soins)}
${lbls('g-lbl',LF)}
</g></g>`;

/* ================= COUPE SAGITTALE (tête et tronc, vue de gauche : l'avant est à gauche de l'écran) ================= */
const SAGSKIN='M236 44 C262 26 312 24 344 44 C370 60 382 92 380 130 C378 160 370 182 356 200 C350 222 348 246 350 270 C356 330 362 420 364 500 C366 560 372 600 380 640 C384 662 382 684 376 700 L250 700 C246 684 240 668 236 652 C224 620 220 590 222 560 C224 520 216 480 216 440 C218 400 224 360 228 330 C230 312 234 296 236 284 C238 270 240 258 238 248 C232 236 226 228 224 222 C214 220 204 216 200 208 C198 200 202 194 200 188 C194 186 192 180 194 176 C190 172 188 166 192 162 C186 158 180 154 178 148 C184 140 192 136 196 128 C198 112 198 96 204 80 C212 62 222 52 236 44 Z';
const vert=(()=>{const P0=[[318,224],[314,236],[311,248],[309,260],[310,272],[313,286],[317,300],[321,315],[324,330],[326,346],[327,362],[327,378],[326,394],[324,410],[321,426],[317,444],[312,464],[308,486],[306,510],[307,534],[312,558]];
 const cum=[0];for(let i=1;i<P0.length;i++)cum.push(cum[i-1]+Math.hypot(P0[i][0]-P0[i-1][0],P0[i][1]-P0[i-1][1]));
 const at=t=>{const d=t*cum[cum.length-1];let i=1;while(i<cum.length-1&&cum[i]<d)i++;const f=(d-cum[i-1])/(cum[i]-cum[i-1]);return[P0[i-1][0]+(P0[i][0]-P0[i-1][0])*f,P0[i-1][1]+(P0[i][1]-P0[i-1][1])*f]};
 const wt=[...Array(7).fill(1),...Array(12).fill(1.4),...Array(5).fill(2)],tot=wt.reduce((x,y)=>x+y);let acc=0;
 const pts=wt.map(w=>{const c=(acc+w/2)/tot;acc+=w;return at(c).map(v=>+v.toFixed(1))});
 let s='',c='';pts.forEach(([x,y],i)=>{const big=i>18,w=big?30:i>6?24:18,h=big?17:i>6?11.5:8,p=pts[Math.min(i+1,pts.length-1)],q=pts[Math.max(i-1,0)],a=Math.atan2(p[0]-q[0],p[1]-q[1])*-57.3;
  s+=`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="3" transform="rotate(${a.toFixed(1)} ${x} ${y})" fill="${BONE}" stroke="${INK}" stroke-width=".9"/>`;
  s+=`<path d="M${x+w/2+6} ${y-2} l14 ${big?2:6}" stroke="${INK}" stroke-width="${big?9:6}" stroke-linecap="round" opacity=".5"/><path d="M${x+w/2+6} ${y-2} l14 ${big?2:6}" stroke="${BONE}" stroke-width="${big?7:4.4}" stroke-linecap="round"/>`});
 const e=pts[19],cord=`M300 170 C302 196 330 214 332 232 C330 260 333 300 340 340 C343 370 342 400 ${(e[0]+22).toFixed(1)} ${e[1]}`;
 return {bones:s+P('M316 566 C330 580 340 604 342 628 C343 642 338 652 330 654 C322 640 316 620 312 600 C308 586 308 574 316 566 Z',BONE,{w:.9,h:false}),cord};})();
const sag=`<g id="v-sag" class="view" hidden><g transform="translate(-59 13) scale(1.14)">
${SYS('s-peau','peau','La peau',`<path d="${SAGSKIN}" fill="url(#cut)" stroke="${INK}" stroke-width="1.3"/>`)}
${SYS('s-loco','locomoteur','Squelette : crâne, colonne, sternum, bassin',`<path d="M210 86 C214 60 240 40 276 34 C318 30 352 44 368 76 C380 100 380 136 370 160 C362 178 348 190 332 196" fill="none" stroke="${INK}" stroke-width="9.6" stroke-linecap="round" opacity=".55"/><path d="M210 86 C214 60 240 40 276 34 C318 30 352 44 368 76 C380 100 380 136 370 160 C362 178 348 190 332 196" fill="none" stroke="${BONE}" stroke-width="8" stroke-linecap="round"/>
${P('M200 150 C210 146 232 146 252 150 L252 158 C232 156 212 156 202 160 Z',BONE,{w:.8,h:false})}
${P('M206 196 C214 190 236 190 246 196 C246 206 240 214 230 216 C218 216 208 210 206 196 Z',BONE,{w:.8,h:false})}
${vert.bones}
${P('M236 290 C240 288 246 290 246 294 L240 400 C238 404 232 404 232 400 Z',BONE,{w:.9,h:false})}
${P('M244 628 C250 620 262 622 264 632 C266 646 260 658 252 660 C244 658 240 640 244 628 Z',BONE,{w:.9,h:false})}`)}
${SYS('s-nerf','nerveux','Encéphale et moelle épinière',`${P('M222 98 C226 66 260 46 298 46 C334 46 358 66 362 98 C364 120 356 140 340 150 C320 160 300 160 284 156 C270 166 250 166 236 156 C224 146 220 120 222 98 Z','#efc6cc')}
<g fill="none" stroke="#9b5868" stroke-width="1.1" opacity=".75"><path d="M240 80 c10 -8 18 4 28 -4 M276 64 c10 6 18 -6 28 2 M312 70 c8 8 16 0 24 10 M238 112 c12 -6 18 8 30 0 M282 100 c10 6 20 -4 30 4 M320 110 c8 -4 16 6 24 0 M250 140 c10 -4 20 4 30 -2"/></g>
${P('M318 156 C328 148 346 150 352 162 C356 174 348 186 334 188 C322 188 314 176 318 156 Z','#e4b0b9')}
<path d="M326 160 c8 2 14 8 18 14 M322 170 c8 2 14 8 16 14" fill="none" stroke="#9b5868" stroke-width=".8" opacity=".7"/>
${P('M292 150 C300 146 310 150 312 160 L314 200 C312 206 302 206 300 200 Z','#e8bcc3',{w:.9,h:false})}
<path d="${vert.cord}" fill="none" stroke="${INK}" stroke-width="6.4" stroke-linecap="round" opacity=".5"/><path d="${vert.cord}" fill="none" stroke="#efd27a" stroke-width="5"/><path class="imp" d="${vert.cord}" fill="none" stroke="#fffbe0" stroke-width="2.2" stroke-linecap="round"/>`)}
${SYS('s-resp','respiratoire','Voies respiratoires : fosses nasales, pharynx, trachée',`${P('M200 150 C190 144 186 138 188 132 C196 128 206 130 212 136 Z','#e7b5a4',{w:.8,h:false})}
<path d="M214 136 C236 132 262 136 280 150 C290 160 292 176 288 196 C286 206 282 216 278 226" fill="none" stroke="${INK}" stroke-width="1" opacity=".6"/>
${L('M278 226 C278 250 280 280 283 310',INK,12,'opacity=".55"')+L('M278 226 C278 250 280 280 283 310','#efe0cf',10)}
<path d="M273 236h10M273 248h10M274 260h10M275 272h10M276 284h10M278 296h10" stroke="${INK}" stroke-width=".7" opacity=".5"/>
<path class="air" d="M200 152 C230 140 270 150 284 176 C290 196 282 214 278 226 C278 260 281 290 283 310" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`)}
${SYS('s-cardio','cardio','Cœur et aorte',`${L('M276 344 C272 300 284 280 302 284 C318 288 320 306 318 330 C316 380 312 440 308 520',INK,10,'opacity=".55"')+L('M276 344 C272 300 284 280 302 284 C318 288 320 306 318 330 C316 380 312 440 308 520',ART,8)+L('M276 344 C272 300 284 280 302 284 C318 288 320 306 318 330 C316 380 312 440 308 520','#ffd6d6',1.6,'class="flow"')}
<g id="sHeart"><g transform="translate(276 372) scale(.72) translate(-276 -372)">${P('M244 352 C246 330 270 318 292 326 C310 334 316 356 310 378 C304 398 290 412 270 416 C254 418 242 406 240 390 C238 376 242 364 244 352 Z','#c64950')}</g></g>`)}
${SYS('s-dig','digestif','Tube digestif et foie',`${P('M196 174 C206 170 222 172 232 178 C236 186 232 194 222 196 C210 196 200 190 196 184 Z','#e48e9a',{w:.8,h:false})}
${L('M292 200 C296 240 300 300 302 360 C304 400 300 430 292 448',INK,7,'opacity=".5"')+L('M292 200 C296 240 300 300 302 360 C304 400 300 430 292 448','#e3a88e',5.4)}
${P('M226 436 C240 420 268 420 290 430 C300 440 300 458 290 470 C270 478 244 478 228 470 C220 460 220 446 226 436 Z','#a85042')}
${P('M268 444 C282 436 302 440 306 456 C308 470 296 482 280 482 C268 480 262 470 264 458 Z','#e6a88b')}
<g fill="none" stroke-linecap="round"><path d="M232 500 C246 492 262 504 276 496 C290 490 300 504 294 516 C286 528 268 518 254 524 C240 530 230 542 238 554 C246 566 266 556 280 562 C292 568 296 582 286 590" stroke="${INK}" stroke-width="11" opacity=".5"/><path d="M232 500 C246 492 262 504 276 496 C290 490 300 504 294 516 C286 528 268 518 254 524 C240 530 230 542 238 554 C246 566 266 556 280 562 C292 568 296 582 286 590" stroke="#efbfa6" stroke-width="9.4"/><path class="peri" d="M232 500 C246 492 262 504 276 496 C290 490 300 504 294 516 C286 528 268 518 254 524 C240 530 230 542 238 554 C246 566 266 556 280 562 C292 568 296 582 286 590" stroke="#fff3ea" stroke-width="3"/>
<path d="M226 486 C246 480 270 482 292 488" stroke="${INK}" stroke-width="13" opacity=".5"/><path d="M226 486 C246 480 270 482 292 488" stroke="#d99b74" stroke-width="11"/>
<path d="M300 590 C306 606 312 624 316 650" stroke="${INK}" stroke-width="11" opacity=".5"/><path d="M300 590 C306 606 312 624 316 650" stroke="#c98a64" stroke-width="9"/></g>`)}
${SYS('s-endo','endocrinien','Pancréas',`<ellipse cx="298" cy="490" rx="24" ry="14" fill="#000" fill-opacity="0"/>${P('M282 486 C292 480 306 482 314 488 C314 494 306 498 296 498 C288 498 282 494 282 486 Z','#ebc27a',{w:.9,h:false})}`)}
${SYS('s-uri','urinaire','Vessie',`${P('M256 612 C262 600 286 600 292 612 C298 628 290 644 274 646 C260 646 252 630 256 612 Z','#ecc964')}`)}
<path d="M226 428 C244 410 272 404 296 410 C316 416 330 428 344 446" fill="none" stroke="#b9675f" stroke-width="3" stroke-linecap="round" opacity=".8"/>
${lbls('s-lbl',[[270,90,'Cerveau','l',150,80],[334,172,'Cervelet','r',400,190],[337,300,'Moelle épinière','r',400,300],[279,262,'Trachée','l',150,250],[300,238,'Œsophage','r',400,238],[206,150,'Fosses nasales','l',150,170],[270,376,'Cœur','l',150,376],[316,400,'Aorte','r',400,410],[258,452,'Foie','l',150,450],[296,462,'Estomac','r',400,462],[300,492,'Pancréas','r',400,494],[244,536,'Intestin grêle','l',150,536],[274,626,'Vessie','l',150,626],[316,640,'Rectum','r',400,640],[240,340,'Sternum','l',150,320],[318,552,'Vertèbres','r',400,552]])}
</g><g class="cutnote"><text x="260" y="862" text-anchor="middle">Coupe sagittale médiane, vue du côté gauche : l'avant du corps est à gauche de l'écran.</text></g>
</g>`;

/* ================= COUPES TRANSVERSALES (vue d'en bas, comme au scanner) ================= */
const ring=(cx,cy,rx,ry)=>{let s='';for(let i=0;i<14;i++){const a=(i/14)*Math.PI*2+.2,x=cx+Math.cos(a)*(rx-16),y=cy+Math.sin(a)*(ry-14);if(Math.abs(Math.cos(a))<.25&&Math.sin(a)<0)continue;if(Math.abs(Math.cos(a))<.3&&Math.sin(a)>0)continue;s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="4.5" transform="rotate(${(a*57.3+90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${BONE}" stroke="${INK}" stroke-width=".8"/>`}return s};
const VERT=(cx,cy,big,sp=56)=>`${P(`M${cx-(big?26:22)} ${cy} C${cx-(big?26:22)} ${cy-24} ${cx+(big?26:22)} ${cy-24} ${cx+(big?26:22)} ${cy} C${cx+(big?24:20)} ${cy+16} ${cx-(big?24:20)} ${cy+16} ${cx-(big?26:22)} ${cy} Z`,BONE,{w:1,h:false})}
${P(`M${cx-16} ${cy+16} C${cx-30} ${cy+26} ${cx-44} ${cy+30} ${cx-52} ${cy+26} M${cx+16} ${cy+16} C${cx+30} ${cy+26} ${cx+44} ${cy+30} ${cx+52} ${cy+26}`,'none',{w:6,s:BONE,h:false})}
${P(`M${cx-14} ${cy+16} C${cx-18} ${cy+sp*.57} ${cx-8} ${cy+sp*.74} ${cx} ${cy+sp} C${cx+8} ${cy+sp*.74} ${cx+18} ${cy+40} ${cx+14} ${cy+16} Z`,BONE,{w:1,h:false})}`;
const CORD=(cx,cy)=>`<circle cx="${cx}" cy="${cy+32}" r="9" fill="#efd27a" stroke="${INK}" stroke-width=".9"/><circle cx="${cx}" cy="${cy+32}" r="3.5" fill="#f6e7b0"/>`;
const T1={cx:260,cy:230,rx:205,ry:132},T2={cx:260,cy:600,rx:208,ry:138};
const trans=`<g id="v-trans" class="view" hidden>
<text class="cuttitle" x="260" y="78" text-anchor="middle">Thorax, à hauteur du cœur (8e vertèbre thoracique)</text>
<g transform="matrix(.78 0 0 .78 57.2 50.6)">${SYS('t1-peau','peau','Peau du thorax',`<ellipse cx="${T1.cx}" cy="${T1.cy}" rx="${T1.rx}" ry="${T1.ry}" fill="#f2cdb6" stroke="${INK}" stroke-width="1.3"/><ellipse cx="${T1.cx}" cy="${T1.cy}" rx="${T1.rx-8}" ry="${T1.ry-8}" fill="#d98e7f" stroke="${INK}" stroke-width=".6" opacity=".9"/>`)}
<ellipse cx="${T1.cx}" cy="${T1.cy+4}" rx="${T1.rx-26}" ry="${T1.ry-26}" fill="#f6e6dc" stroke="${INK}" stroke-width=".6"/>
${SYS('t1-loco','locomoteur','Côtes, sternum et vertèbre',ring(T1.cx,T1.cy+4,T1.rx-8,T1.ry-8)+P(`M${T1.cx-14} ${T1.cy-116} C${T1.cx-14} ${T1.cy-122} ${T1.cx+14} ${T1.cy-122} ${T1.cx+14} ${T1.cy-116} L${T1.cx+12} ${T1.cy-104} L${T1.cx-12} ${T1.cy-104} Z`,BONE,{w:1,h:false})+VERT(T1.cx,T1.cy+70,false))}
${SYS('t1-nerf','nerveux','Moelle épinière',`<circle cx="${T1.cx}" cy="${T1.cy+102}" r="25" fill="#000" fill-opacity="0"/>`+CORD(T1.cx,T1.cy+70))}
${SYS('t1-resp','respiratoire','Poumons',`${P(`M${T1.cx-30} ${T1.cy-90} C${T1.cx-80} ${T1.cy-100} ${T1.cx-150} ${T1.cy-80} ${T1.cx-172} ${T1.cy-20} C${T1.cx-182} ${T1.cy+30} ${T1.cx-160} ${T1.cy+86} ${T1.cx-100} ${T1.cy+92} C${T1.cx-70} ${T1.cy+94} ${T1.cx-44} ${T1.cy+74} ${T1.cx-42} ${T1.cy+50} C${T1.cx-58} ${T1.cy+20} ${T1.cx-62} ${T1.cy-20} ${T1.cx-50} ${T1.cy-56} C${T1.cx-44} ${T1.cy-72} ${T1.cx-36} ${T1.cy-84} ${T1.cx-30} ${T1.cy-90} Z`,'#eaa9a9')}
${P(`M${T1.cx+70} ${T1.cy-60} C${T1.cx+110} ${T1.cy-92} ${T1.cx+156} ${T1.cy-70} ${T1.cx+172} ${T1.cy-20} C${T1.cx+182} ${T1.cy+30} ${T1.cx+160} ${T1.cy+86} ${T1.cx+110} ${T1.cy+92} C${T1.cx+82} ${T1.cy+94} ${T1.cx+60} ${T1.cy+78} ${T1.cx+56} ${T1.cy+56} C${T1.cx+80} ${T1.cy+30} ${T1.cx+92} ${T1.cy} ${T1.cx+88} ${T1.cy-28} C${T1.cx+86} ${T1.cy-44} ${T1.cx+78} ${T1.cy-56} ${T1.cx+70} ${T1.cy-60} Z`,'#eaa9a9')}
<g fill="none" stroke="#b56a70" stroke-width=".7" opacity=".7"><path d="M${T1.cx-60} ${T1.cy+30} c-20 -10 -40 -6 -60 4 M${T1.cx-70} ${T1.cy-20} c-20 -6 -50 0 -70 10 M${T1.cx+70} ${T1.cy+30} c20 -10 40 -6 60 4 M${T1.cx+90} ${T1.cy-20} c20 -6 40 0 60 10"/></g>`)}
${SYS('t1-cardio','cardio','Cœur et aorte',`<g id="tHeart">${P(`M${T1.cx-50} ${T1.cy-40} C${T1.cx-40} ${T1.cy-92} ${T1.cx+30} ${T1.cy-96} ${T1.cx+70} ${T1.cy-56} C${T1.cx+96} ${T1.cy-28} ${T1.cx+90} ${T1.cy+30} ${T1.cx+56} ${T1.cy+50} C${T1.cx+20} ${T1.cy+66} ${T1.cx-30} ${T1.cy+60} ${T1.cx-48} ${T1.cy+30} C${T1.cx-60} ${T1.cy+10} ${T1.cx-58} ${T1.cy-18} ${T1.cx-50} ${T1.cy-40} Z`,'#b84a52')}
<path d="M${T1.cx-34} ${T1.cy-50} C${T1.cx-20} ${T1.cy-80} ${T1.cx+20} ${T1.cy-82} ${T1.cx+30} ${T1.cy-60} C${T1.cx+18} ${T1.cy-40} ${T1.cx-10} ${T1.cy-34} ${T1.cx-34} ${T1.cy-50} Z" fill="#5b74bd"/>
<path d="M${T1.cx+18} ${T1.cy-34} C${T1.cx+50} ${T1.cy-52} ${T1.cx+76} ${T1.cy-24} ${T1.cx+66} ${T1.cy+10} C${T1.cx+56} ${T1.cy+34} ${T1.cx+30} ${T1.cy+30} ${T1.cx+20} ${T1.cy+8} C${T1.cx+12} ${T1.cy-8} ${T1.cx+10} ${T1.cy-24} ${T1.cx+18} ${T1.cy-34} Z" fill="#d6505a"/>
<path d="M${T1.cx-44} ${T1.cy-20} C${T1.cx-30} ${T1.cy-34} ${T1.cx-8} ${T1.cy-28} ${T1.cx-6} ${T1.cy-8} C${T1.cx-6} ${T1.cy+14} ${T1.cx-30} ${T1.cy+24} ${T1.cx-42} ${T1.cy+10} C${T1.cx-50} ${T1.cy} ${T1.cx-50} ${T1.cy-12} ${T1.cx-44} ${T1.cy-20} Z" fill="#5b74bd"/>
<path d="M${T1.cx-4} ${T1.cy+20} C${T1.cx+10} ${T1.cy+12} ${T1.cx+36} ${T1.cy+16} ${T1.cx+40} ${T1.cy+32} C${T1.cx+30} ${T1.cy+46} ${T1.cx+4} ${T1.cy+46} ${T1.cx-4} ${T1.cy+34} Z" fill="#d6505a"/></g>
<circle cx="${T1.cx+38}" cy="${T1.cy+62}" r="12" fill="${ART}" stroke="${INK}" stroke-width="1"/><circle cx="${T1.cx+38}" cy="${T1.cy+62}" r="6" fill="#e86a72"/>`)}
${SYS('t1-dig','digestif','Œsophage',`<circle cx="${T1.cx+12}" cy="${T1.cy+43}" r="25" fill="#000" fill-opacity="0"/><circle cx="${T1.cx+12}" cy="${T1.cy+43}" r="7.5" fill="#e3a88e" stroke="${INK}" stroke-width="1"/><path d="M${T1.cx+8} ${T1.cy+43} h8" stroke="${INK}" stroke-width=".8"/>`)}</g>
<text class="cuttitle" x="260" y="448" text-anchor="middle">Abdomen, à hauteur des reins (1re vertèbre lombaire)</text>
<g transform="matrix(.78 0 0 .78 57.2 132)">${SYS('t2-peau','peau','Peau de l\'abdomen',`<ellipse cx="${T2.cx}" cy="${T2.cy}" rx="${T2.rx}" ry="${T2.ry}" fill="#f2cdb6" stroke="${INK}" stroke-width="1.3"/><ellipse cx="${T2.cx}" cy="${T2.cy}" rx="${T2.rx-8}" ry="${T2.ry-8}" fill="#d98e7f" stroke="${INK}" stroke-width=".6" opacity=".9"/>`)}
<ellipse cx="${T2.cx}" cy="${T2.cy}" rx="${T2.rx-22}" ry="${T2.ry-22}" fill="#f6e6dc" stroke="${INK}" stroke-width=".6"/>
${SYS('t2-loco','locomoteur','Vertèbre lombaire',VERT(T2.cx,T2.cy+62,true)+`<path d="M${T2.cx-34} ${T2.cy+52} C${T2.cx-58} ${T2.cy+48} ${T2.cx-68} ${T2.cy+70} ${T2.cx-60} ${T2.cy+90} C${T2.cx-48} ${T2.cy+96} ${T2.cx-34} ${T2.cy+82} ${T2.cx-34} ${T2.cy+52} Z M${T2.cx+34} ${T2.cy+52} C${T2.cx+58} ${T2.cy+48} ${T2.cx+68} ${T2.cy+70} ${T2.cx+60} ${T2.cy+90} C${T2.cx+48} ${T2.cy+96} ${T2.cx+34} ${T2.cy+82} ${T2.cx+34} ${T2.cy+52} Z" fill="#cf7d70" stroke="${INK}" stroke-width=".7"/>`)}
${SYS('t2-nerf','nerveux','Moelle épinière',`<circle cx="${T2.cx}" cy="${T2.cy+94}" r="25" fill="#000" fill-opacity="0"/>`+CORD(T2.cx,T2.cy+62))}
${SYS('t2-dig','digestif','Foie, estomac, intestins',`${P(`M${T2.cx-20} ${T2.cy-104} C${T2.cx-80} ${T2.cy-112} ${T2.cx-160} ${T2.cy-90} ${T2.cx-178} ${T2.cy-30} C${T2.cx-188} ${T2.cy+10} ${T2.cx-170} ${T2.cy+56} ${T2.cx-130} ${T2.cy+70} C${T2.cx-100} ${T2.cy+76} ${T2.cx-80} ${T2.cy+50} ${T2.cx-82} ${T2.cy+20} C${T2.cx-60} ${T2.cy-10} ${T2.cx-40} ${T2.cy-40} ${T2.cx-20} ${T2.cy-104} Z`,'#a85042')}
<ellipse cx="${T2.cx-88}" cy="${T2.cy-30}" rx="12" ry="8" fill="#7a9a52" stroke="${INK}" stroke-width=".8"/>
${P(`M${T2.cx+10} ${T2.cy-100} C${T2.cx+60} ${T2.cy-112} ${T2.cx+130} ${T2.cy-90} ${T2.cx+150} ${T2.cy-50} C${T2.cx+160} ${T2.cy-20} ${T2.cx+130} ${T2.cy} ${T2.cx+90} ${T2.cy-6} C${T2.cx+50} ${T2.cy-12} ${T2.cx+10} ${T2.cy-30} ${T2.cx-6} ${T2.cy-60} C${T2.cx-10} ${T2.cy-80} ${T2.cx-4} ${T2.cy-96} ${T2.cx+10} ${T2.cy-100} Z`,'#e6a88b')}
<path d="M${T2.cx+30} ${T2.cy-70} c30 -6 70 0 96 20" fill="none" stroke="${INK}" stroke-width=".7" opacity=".5"/>
${P(`M${T2.cx+150} ${T2.cy+6} C${T2.cx+176} ${T2.cy+10} ${T2.cx+184} ${T2.cy+50} ${T2.cx+166} ${T2.cy+74} C${T2.cx+150} ${T2.cy+80} ${T2.cx+134} ${T2.cy+60} ${T2.cx+136} ${T2.cy+34} C${T2.cx+138} ${T2.cy+18} ${T2.cx+142} ${T2.cy+8} ${T2.cx+150} ${T2.cy+6} Z`,'#8f4a62')}
<g fill="#efbfa6" stroke="${INK}" stroke-width=".8"><circle cx="${T2.cx-40}" cy="${T2.cy-80}" r="12"/><circle cx="${T2.cx-60}" cy="${T2.cy-6}" r="11"/><circle cx="${T2.cx+110}" cy="${T2.cy+34}" r="11"/></g>
<circle cx="${T2.cx-42}" cy="${T2.cy+12}" r="9" fill="#e8b69a" stroke="${INK}" stroke-width=".8"/>`)}
${SYS('t2-endo','endocrinien','Pancréas','<g transform="translate(0 -10)">'+P(`M${T2.cx-48} ${T2.cy+14} C${T2.cx-30} ${T2.cy} ${T2.cx+30} ${T2.cy+8} ${T2.cx+70} ${T2.cy+2} C${T2.cx+100} ${T2.cy-2} ${T2.cx+124} ${T2.cy+6} ${T2.cx+128} ${T2.cy+18} C${T2.cx+100} ${T2.cy+26} ${T2.cx+60} ${T2.cy+28} ${T2.cx+20} ${T2.cy+30} C${T2.cx-10} ${T2.cy+32} ${T2.cx-40} ${T2.cy+30} ${T2.cx-48} ${T2.cy+14} Z`,'#ebc27a')+'</g>')}
${SYS('t2-cardio','cardio','Aorte et veine cave inférieure',`<ellipse cx="${T2.cx-4}" cy="${T2.cy+33}" rx="40" ry="20" fill="#000" fill-opacity="0"/><circle cx="${T2.cx+16}" cy="${T2.cy+33}" r="10" fill="${ART}" stroke="${INK}" stroke-width="1"/><circle cx="${T2.cx+16}" cy="${T2.cy+33}" r="5" fill="#e86a72"/><ellipse cx="${T2.cx-24}" cy="${T2.cy+33}" rx="13" ry="9" fill="${VEN}" stroke="${INK}" stroke-width="1"/>`)}
${SYS('t2-uri','urinaire','Reins',`${P(`M${T2.cx-100} ${T2.cy+44} C${T2.cx-128} ${T2.cy+44} ${T2.cx-140} ${T2.cy+70} ${T2.cx-128} ${T2.cy+92} C${T2.cx-116} ${T2.cy+106} ${T2.cx-90} ${T2.cy+100} ${T2.cx-82} ${T2.cy+84} C${T2.cx-90} ${T2.cy+76} ${T2.cx-90} ${T2.cy+60} ${T2.cx-82} ${T2.cy+54} C${T2.cx-86} ${T2.cy+48} ${T2.cx-92} ${T2.cy+44} ${T2.cx-100} ${T2.cy+44} Z`,'#a2413c')}
${P(`M${T2.cx+100} ${T2.cy+44} C${T2.cx+128} ${T2.cy+44} ${T2.cx+140} ${T2.cy+70} ${T2.cx+128} ${T2.cy+92} C${T2.cx+116} ${T2.cy+106} ${T2.cx+90} ${T2.cy+100} ${T2.cx+82} ${T2.cy+84} C${T2.cx+90} ${T2.cy+76} ${T2.cx+90} ${T2.cy+60} ${T2.cx+82} ${T2.cy+54} C${T2.cx+86} ${T2.cy+48} ${T2.cx+92} ${T2.cy+44} ${T2.cx+100} ${T2.cy+44} Z`,'#a2413c')}`)}</g>
${lbls('t-lbl',(()=>{const k=.78,P1=(x,y)=>[T1.cx+(x-T1.cx)*k,T1.cy+(y-T1.cy)*k],P2=(x,y)=>[T2.cx+(x-T2.cx)*k,T2.cy+(y-T2.cy)*k];
 const L=(p,t,s,ly)=>[p[0],p[1],t,s,s=='l'?96:424,ly];
 return [L(P1(T1.cx,T1.cy-112),'Sternum','l',118),L(P1(T1.cx-30,T1.cy-56),'Ventricule|droit','l',158),L(P1(T1.cx-120,T1.cy+10),'Poumon|droit','l',208),L(P1(T1.cx-30,T1.cy-4),'Oreillette|droite','l',258),L(P1(T1.cx+12,T1.cy+43),'Œsophage','l',300),L(P1(T1.cx,T1.cy+102),'Moelle|épinière','l',338),
 L(P1(T1.cx+130,T1.cy-20),'Poumon|gauche','r',130),L(P1(T1.cx+44,T1.cy-4),'Ventricule|gauche','r',196),L(P1(T1.cx+18,T1.cy+32),'Oreillette|gauche','r',252),L(P1(T1.cx+38,T1.cy+62),'Aorte','r',300),
 L(P2(T2.cx-120,T2.cy-40),'Foie','l',520),L(P2(T2.cx-24,T2.cy+33),'Veine cave|inférieure','l',628),L(P2(T2.cx-110,T2.cy+74),'Rein droit','l',684),L(P2(T2.cx,T2.cy+90),'Vertèbre','l',722),
 L(P2(T2.cx+80,T2.cy-60),'Estomac','r',512),L(P2(T2.cx+50,T2.cy+6),'Pancréas','r',566),L(P2(T2.cx+160,T2.cy+40),'Rate','r',614),L(P2(T2.cx+16,T2.cy+33),'Aorte','r',658),L(P2(T2.cx+110,T2.cy+74),'Rein|gauche','r',706)]})())}
<g class="cutnote"><text x="260" y="808" text-anchor="middle">Coupes vues d'en bas, comme au scanner :</text><text x="260" y="830" text-anchor="middle">la droite du patient est à gauche de l'écran, l'avant en haut.</text></g>
</g>`;

const z=document.getElementById('zoomable');
z.innerHTML=defs+front+sag+trans;
})();
