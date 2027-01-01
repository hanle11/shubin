(function(){
// Each box: id, initials, names as [text, link], then plain lines; kids are the boxes below it.
const family={
 "id": "zy",
 "initials": [
  "Z",
  "Y"
 ],
 "names": [
  [
   "Zalman Shubin",
   "eng/zalman.html"
  ],
  [
   "Yenta Shubin",
   "eng/yenta.html"
  ]
 ],
 "lines": [],
 "kids": [
  {
   "id": "m",
   "initials": [
    "M"
   ],
   "names": [
    [
     "Menachem Mendel",
     "eng/menachem-mendel.html"
    ],
    [
     "Shubin",
     "eng/menachem-mendel.html"
    ]
   ],
   "lines": [
    "(Mikhail)",
    "1938 to 1997",
    [
     "+ Lidia Shubin",
     "eng/lidia.html"
    ],
    [
     "+ Lea Shubin",
     "https://hanle11.github.io/pukshansky/eng/lea.html"
    ]
   ],
   "kids": [
    {
     "id": "x",
     "initials": [
      "A"
     ],
     "names": [
      [
       "Alex Shubin",
       ""
      ]
     ],
     "lines": [],
     "kids": [
      {
       "id": "x2",
       "names": [
        [
         "2 children",
         ""
        ]
       ],
       "lines": [
        "(kept private)"
       ]
      }
     ]
    },
    {
     "id": "h",
     "initials": [
      "H"
     ],
     "names": [
      [
       "Hani Shubin",
       "https://hanle11.github.io/pukshansky/eng/hani.html"
      ]
     ],
     "lines": [],
     "kids": [
      {
       "id": "h2",
       "names": [
        [
         "2 children",
         ""
        ]
       ],
       "lines": [
        "(kept private)"
       ]
      }
     ]
    }
   ]
  }
 ]
};
// A second branch: dashed lines mark every link that is only a maybe.
const side={
 "id": "pb",
 "initials": [
  "P",
  "S"
 ],
 "names": [
  [
   "Pinchas Beilinson",
   "eng/pinchas-beilinson.html"
  ],
  [
   "Sara Yudkina",
   "eng/sara-yudkina.html"
  ]
 ],
 "lines": [],
 "kids": [
  {
   "id": "mn",
   "maybe": true,
   "initials": [
    "M"
   ],
   "names": [
    [
     "Manya",
     "eng/manya.html"
    ]
   ],
   "lines": [
    "maybe Maria"
   ],
   "kids": [
    {
     "id": "hm",
     "initials": [
      "H"
     ],
     "names": [
      [
       "Haim Tolotchinsky",
       "eng/haim.html"
      ]
     ],
     "lines": [
      [
       "+ Talia",
       "eng/talia-haims-wife.html"
      ]
     ]
    },
    {
     "id": "ts",
     "initials": [
      "T"
     ],
     "names": [
      [
       "Talia",
       "eng/talia-haims-sister.html"
      ]
     ],
     "lines": [],
     "kids": [
      {
       "id": "pn",
       "initials": [
        "P"
       ],
       "names": [
        [
         "Pinchas",
         "eng/pinchas.html"
        ]
       ],
       "lines": []
      }
     ]
    }
   ]
  },
  {
   "id": "hb",
   "initials": [
    "H"
   ],
   "names": [
    [
     "Haim Beilinson",
     "eng/haim-beilinson.html"
    ]
   ],
   "lines": [
    "1925 – 1945"
   ]
  }
 ]
};
const MAYBE_COUSINS='maybe cousins',MAYBE_FAMILY='maybe Yenta’s family';
const isRoot=d=>d===family||d===side;
const LABEL={open:'Expand',close:'Collapse'};
const F=44,W=128,S=140,ROOT=190,box=document.getElementById('treebox');
const open=new Set(['zy','m','x','h','pb','mn','ts']);
const kidsOf=d=>open.has(d.id)?d.kids||[]:[];
const ownWidth=d=>isRoot(d)?ROOT+16:S;
const widthOf=d=>Math.max(ownWidth(d),kidsOf(d).reduce((s,k)=>s+widthOf(k),0));
const heightOf=d=>(d.initials?F:0)+(d.names.length+d.lines.length)*15+(!isRoot(d)&&d.kids?42:24);
const text=(x,y,t,size,weight,fill)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}">${t}</text>`;
const link=(href,inner)=>href?`<a href="${href}">${inner}</a>`:inner;
const button=(d,cx,y)=>{const t=open.has(d.id)?LABEL.close:LABEL.open;return `<g class="btn" role="button" tabindex="0" aria-expanded="${open.has(d.id)}" aria-label="${t}" data-key="${d.id}"><rect x="${cx-44}" y="${y}" width="88" height="20" rx="10" fill="#fff" stroke="#2546c7"/>${text(cx,y+14,t,11,600,'#2546c7')}</g>`;};
let rootX=0;
function render(){
 const boxes=[],lines=[],dashes=[];let bottom=0;
 function walk(d,left,y){
  const w=isRoot(d)?ROOT:W,h=heightOf(d),cx=left+widthOf(d)/2,kids=kidsOf(d);
  boxes.push({d,x:cx-w/2,y,w,h});bottom=Math.max(bottom,y+h);
  if(kids.length){
   const next=y+h+36,mid=next-18;let at=left+(widthOf(d)-kids.reduce((s,k)=>s+widthOf(k),0))/2;
   const c=kids.map(k=>{const r=walk(k,at,next);at+=widthOf(k);return r;});
   c.forEach((x,i)=>(kids[i].maybe?dashes:lines).push(`M${cx} ${y+h}V${mid}H${x}V${next}`));
  }
  return cx;
 }
 rootX=walk(family,16,16);
 const left=widthOf(family)+56;let extra='';
 walk(side,left,16);
 const at=id=>boxes.find(b=>b.d.id===id),m=at('m');
 const join=(p,q,label)=>{if(!p||!q)return;const x1=p.x+p.w,y0=p.y+30;dashes.push(`M${x1} ${y0}H${q.x}`);extra+=text((x1+q.x)/2,y0-8,label,11,400,'#5d606b');};
 join(at('zy'),at('pb'),MAYBE_FAMILY);join(m,at('mn'),MAYBE_COUSINS);
 rootX=m?m.x+m.w/2:rootX;
 const width=left+widthOf(side)+16,height=bottom+16;
 let s=`<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="display:block;margin:auto;max-width:none" text-anchor="middle"><path d="${lines.join('')}" fill="none" stroke="#c9cac4" stroke-width="1.5"/><path d="${dashes.join('')}" fill="none" stroke="#8b8e99" stroke-width="1.5" stroke-dasharray="5 5"/>`+extra;
 for(const {d,x,y,w,h} of boxes){
  const dark=isRoot(d),cx=x+w/2,n=(d.initials||[]).length,top=n?F:0;
  s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${dark?'#17181c':'#fff'}" stroke="${dark?'#17181c':'#e0e0da'}"/>`;
  (d.initials||[]).forEach((t,i)=>{const px=cx+(i-(n-1)/2)*42;s+=link(d.names[i][1],`<circle cx="${px}" cy="${y+29}" r="19" fill="#e9ecf8"/>${text(px,y+34,t,14,600,'#2546c7')}`);});
  d.names.forEach(([t,href],j)=>{s+=link(href,text(cx,y+22+top+j*15,t,12.5,600,dark?'#fff':href?'#2546c7':'#17181c'));});
  d.lines.forEach((l,j)=>{const [t,href]=[].concat(l);s+=link(href,text(cx,y+22+top+(d.names.length+j)*15,t,11,400,href?'#2546c7':dark?'#c5c7d0':'#5d606b'));});
  if(!dark&&d.kids)s+=button(d,cx,y+h-28);
 }
 box.innerHTML=s+'</svg>';
}
function flip(key){open.has(key)?open.delete(key):open.add(key);render();const b=box.querySelector(`[data-key="${key}"]`);if(b)b.focus({preventScroll:true});}
box.addEventListener('click',e=>{const b=e.target.closest('[data-key]');if(b)flip(b.dataset.key);});
box.addEventListener('keydown',e=>{const b=e.target.closest('[data-key]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();flip(b.dataset.key);}});
render();box.scrollLeft=rootX-box.clientWidth/2;
})();
