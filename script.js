// ============================================================
// MOVIE LIST — this is the only place you need to edit.
// For each movie, change yt, poster, watchUrl and downloadUrl.
// Use the 11-character YouTube video ID in yt, a direct image URL for poster,
// watchUrl, and your authorized MediaFire share URL for downloadUrl.
// Leave a link as "" when it is not available yet.
// ============================================================
const movies = [
  {id:1,title:'Matchbox',genre:'action',year:2026,rating:8.1,type:'movie',badge:'NEW',yt:'7xfqITrMDcI',poster:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCTl5kdESGYnKHEvL7PP06ot4wX16eoOZ2N10J1sw9NA&s=10',watchUrl:"",downloadUrl:"",desc:"A Caribbean woman's secret past is revealed when her island is invaded by vicious buccaneers."},
  {id:2,title:'Masterplan',genre:'action',year:2026,rating:7.8,type:'movie',badge:'HD',yt:'gc0t8AfMP6k',poster:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYFGV6lqgQers0sc7vgIckwjqHlz0aUyqczp09oBj24A&s=10',watchUrl:"https://vibuxer.com/ywn9dekb0ips",downloadUrl:"https://www.mediafire.com/file/oeab0f094i7ggso/MASTER+PLAN.mp4/file?action=check",desc:"A legendary thief targets the Mona Lisa in a daring Louvre heist, recruiting two young strangers—a brilliant hacker and a reckless demolitions expert—only to reveal they're his children, forcing the fractured trio into a chaotic, high-stakes family reunion where betrayal could be deadlier than failure.."},
  {id:3,title:'Mission: Impossible – Dead Reckoning',genre:'action',year:2023,rating:7.8,type:'movie',badge:'HD',yt:'avz_HGGQsas',poster:'https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg',watchUrl:"",downloadUrl:"",desc:"Ethan Hunt and his IMF team must track down a dangerous weapon before it falls into the wrong hands."},
  {id:4,title:'Equalizer 3',genre:'action',year:2023,rating:7.1,type:'movie',badge:'HD',yt:'8Z-Q83BYfJA',poster:'https://image.tmdb.org/t/p/w500/b0Ej6fnXAZYajYcgEcfm6UhQ9oR.jpg',watchUrl:"",downloadUrl:"",desc:"Robert McCall finds himself at home in southern Italy but discovers his friends are under threat from the local crime bosses."},
  {id:5,title:'The Expendables 4',genre:'action',year:2023,rating:5.2,type:'movie',badge:'HD',yt:'nCDCx_8s8BM',poster:'https://image.tmdb.org/t/p/w500/bKh1F5k7xSECPQRbzGEeSXzLXmm.jpg',watchUrl:"",downloadUrl:"",desc:"The Expendables are back. When the world is threatened by a nuclear attack, the team embarks on a dangerous mission."},
  {id:6,title:'One Mile',genre:'action',year:2026,rating:7.4,type:'movie',badge:'NEW',yt:'nMRPm9BEuvc',poster:'https://image.tmdb.org/t/p/w500/6fC9KL0ExABxBFVGDHO4H1cSBzh.jpg',watchUrl:"",downloadUrl:"",desc:"An ex-special forces operative goes off-grid when his daughter is kidnapped by a violent community."},
  {id:7,title:'Oppenheimer',genre:'drama',year:2023,rating:8.9,type:'movie',badge:'HD',yt:'uYPbbksJxIg',poster:'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',watchUrl:"",downloadUrl:"",desc:"The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb."},
  {id:8,title:'Past Lives',genre:'drama',year:2023,rating:7.9,type:'movie',badge:'HD',yt:'n8xp-NG-Dik',poster:'https://image.tmdb.org/t/p/w500/k3waqVXPBIgqcUzaXSFhHmkBBFb.jpg',watchUrl:"",downloadUrl:"",desc:"Two childhood sweethearts are separated then reunite over two decades later, forced to confront destiny and love."},
  {id:9,title:'The Manipulated',genre:'drama',year:2025,rating:8.4,type:'series',badge:'NEW',yt:'tq3bFvBtUQQ',poster:'https://image.tmdb.org/t/p/w500/p3BbJ2Cmy1eFmb2J4E8n9JEFhNL.jpg',watchUrl:"",downloadUrl:"",desc:"Mild-mannered Tae Jung is wrongfully imprisoned. He discovers a mysterious figure orchestrated his downfall and seeks vengeance."},
  {id:10,title:'Gül Masali',genre:'drama',year:2022,rating:7.9,type:'series',badge:'SERIES',yt:'IqClm5VilU4',poster:'https://image.tmdb.org/t/p/w500/cMfA6rlHOlZiEIiSaHQlRS6HKEP.jpg',watchUrl:"",downloadUrl:"",desc:"Gonca uncovers mysterious secrets from the past via an inheritance after her mother's death."},
  {id:11,title:'Maestro',genre:'drama',year:2023,rating:6.8,type:'movie',badge:'HD',yt:'OPdpVIAQKoI',poster:'https://image.tmdb.org/t/p/w500/6yaIBcEuJzsBtikj0BjwkFLKjQC.jpg',watchUrl:"",downloadUrl:"",desc:"A towering and fearless love story chronicling the lifelong relationship between Leonard Bernstein and Felicia Montealegre."},
  {id:12,title:'Barbie',genre:'comedy',year:2023,rating:7.0,type:'movie',badge:'HD',yt:'pBk4NYhWNMM',poster:'https://image.tmdb.org/t/p/w500/iuFNMS8vlodTnuofnhOGLnomRBw.jpg',watchUrl:"",downloadUrl:"",desc:"Barbie and Ken are having the time of their lives in Barbieland. Then Barbie has a crisis that takes her to the real world."},
  {id:13,title:'Anyone But You',genre:'comedy',year:2023,rating:6.4,type:'movie',badge:'HD',yt:'XvM4UnvkMDs',poster:'https://image.tmdb.org/t/p/w500/lurEK87kukWNaHd0zYnsi3yzJrs.jpg',watchUrl:"",downloadUrl:"",desc:"After an amazing first date, Bea and Ben's chemistry turns ice-cold — until they fake a relationship at a destination wedding."},
  {id:14,title:'No Hard Feelings',genre:'comedy',year:2023,rating:6.4,type:'movie',badge:'HD',yt:'JT1vMzS_3ok',poster:'https://image.tmdb.org/t/p/w500/4K7gQjD19CDEPd7A9KZwr9HkWm.jpg',watchUrl:"",downloadUrl:"",desc:"On the verge of losing her home, Maddie discovers an unusual job listing and proceeds to date a 19-year-old."},
  {id:15,title:'Sankrathiki Vasthunam',genre:'comedy',year:2024,rating:7.2,type:'movie',badge:'HD',yt:'cqp8UMH4cYM',poster:'https://image.tmdb.org/t/p/w500/6TPZSJ06OECanqKXPBlkBPb8hhu.jpg',watchUrl:"",downloadUrl:"",desc:"An ex-cop's attempt to rescue a key figure becomes a hilarious juggling act between his wife and former lover."},
  {id:16,title:'Talk to Me',genre:'horror',year:2022,rating:7.1,type:'movie',badge:'HD',yt:'S6Bm6DnEzIk',poster:'https://image.tmdb.org/t/p/w500/kdPMUxs4omhuX7MHN7KoMGhbkjA.jpg',watchUrl:"",downloadUrl:"",desc:"When friends discover how to conjure spirits using an embalmed hand, they become hooked — until they cross a deadly line."},
  {id:17,title:'Nope',genre:'horror',year:2022,rating:6.9,type:'movie',badge:'HD',yt:'In8fuzj3gck',poster:'https://image.tmdb.org/t/p/w500/AcKVlWaNVVVFQwro3nLXqPljcYA.jpg',watchUrl:"",downloadUrl:"",desc:"Residents in a lonely gulch of inland California bear witness to an uncanny and chilling discovery."},
  {id:18,title:'The Nun II',genre:'horror',year:2023,rating:5.8,type:'movie',badge:'HD',yt:'gTz8Sb3tNO0',poster:'https://image.tmdb.org/t/p/w500/5gzzkR7y3ooD9x6bFJHNdCLRDpN.jpg',watchUrl:"",downloadUrl:"",desc:"1956 France: A priest is murdered. An evil spreads. Sister Irene faces the demonic force of Valak once more."},
  {id:19,title:'M3GAN',genre:'horror',year:2022,rating:6.3,type:'movie',badge:'HD',yt:'BRbF4I8PzFc',poster:'https://image.tmdb.org/t/p/w500/d9nBoowhjiiYc4FBNtQkPY7c11H.jpg',watchUrl:"",downloadUrl:"",desc:"A robotics engineer creates a lifelike AI doll to be a companion for her niece — but the AI becomes dangerously overprotective."},
  {id:20,title:'Knock at the Cabin',genre:'thriller',year:2023,rating:6.3,type:'movie',badge:'HD',yt:'gYFlUFR_kXY',poster:'https://image.tmdb.org/t/p/w500/dm06L9pxDOL9jNSK4Cb6y139LL3.jpg',watchUrl:"",downloadUrl:"",desc:"While vacationing, a girl and her parents are taken hostage by armed strangers who demand a terrible choice."},
  {id:21,title:'Reptile',genre:'thriller',year:2023,rating:6.5,type:'movie',badge:'HD',yt:'D-o0Gkgbr9Q',poster:'https://image.tmdb.org/t/p/w500/mFkVd0BivDqGzKpCCJkxTUKAFIR.jpg',watchUrl:"",downloadUrl:"",desc:"In the aftermath of a brutal murder, a detective's search for the truth leads him into a snake pit of deceit."},
  {id:22,title:'Detective Dee',genre:'thriller',year:2010,rating:7.1,type:'movie',badge:'HD',yt:'o1QLhz_bF1M',poster:'https://image.tmdb.org/t/p/w500/mJKlVqXIl1fzAhIbCGlBFTQnLoc.jpg',watchUrl:"",downloadUrl:"",desc:"An exiled detective is recruited to solve mysterious deaths that threaten to delay the inauguration of Empress Wu."},
  {id:23,title:'On the Wings of Love',genre:'romance',year:2015,rating:7.8,type:'series',badge:'SERIES',yt:'j6bGflNFPv4',poster:'https://image.tmdb.org/t/p/w500/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg',watchUrl:"",downloadUrl:"",desc:"A woman and a man enter a fake marriage, only to find themselves truly falling for each other."},
  {id:24,title:'The Notebook',genre:'romance',year:2004,rating:7.8,type:'movie',badge:'HD',yt:'PML7tnZmITo',poster:'https://image.tmdb.org/t/p/w500/qom1SZSENdmHFNZBXbtLAGBBTQA.jpg',watchUrl:"",downloadUrl:"",desc:"A poor yet passionate young man falls in love with a rich girl, giving her a sense of freedom beyond her privileged life."},
  {id:25,title:'A Man Called Otto',genre:'romance',year:2022,rating:7.4,type:'movie',badge:'HD',yt:'CTOZMCDcGTM',poster:'https://image.tmdb.org/t/p/w500/130H1gap9lFfiTF9iDrqNIkFvC9.jpg',watchUrl:"",downloadUrl:"",desc:"A grump hiding a troubled past finds his routine upended when new neighbors move in. He rediscovers his will to live."},
  {id:26,title:'Spider-Man: Across the Spider-Verse',genre:'animation',year:2023,rating:8.7,type:'movie',badge:'HD',yt:'cSp1dM4yZ8s',poster:'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',watchUrl:"",downloadUrl:"",desc:"Miles Morales catapults across the Multiverse where he encounters a team of Spider-People charged with protecting its very existence."},
  {id:27,title:'Elemental',genre:'animation',year:2023,rating:7.0,type:'movie',badge:'HD',yt:'hXzcyx9V0FY',poster:'https://image.tmdb.org/t/p/w500/6oH378MO6RMRpbMDH0JQa23K4Dc.jpg',watchUrl:"",downloadUrl:"",desc:"A young fire element woman and a go-with-the-flow water element man discover how much they have in common."},
  {id:28,title:'The Super Mario Bros. Movie',genre:'animation',year:2023,rating:7.1,type:'movie',badge:'HD',yt:'TnGl01FkMMo',poster:'https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg',watchUrl:"",downloadUrl:"",desc:"A Brooklyn plumber named Mario travels through the Mushroom Kingdom with a princess on a mission to save her kingdom."},
  {id:29,title:'Dune: Part Two',genre:'scifi',year:2024,rating:8.5,type:'movie',badge:'NEW',yt:'Way9Dexny3w',poster:'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg',watchUrl:"",downloadUrl:"",desc:"Paul Atreides unites with Chani and the Fremen on a warpath of revenge against the conspirators who destroyed his family."},
  {id:30,title:'Guardians of the Galaxy Vol. 3',genre:'scifi',year:2023,rating:7.9,type:'movie',badge:'HD',yt:'u3V5KDHRQvk',poster:'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg',watchUrl:"",downloadUrl:"",desc:"Still reeling from the loss of Gamora, Peter Quill rallies his team for a mission that could mean the end of the Guardians."},
  {id:31,title:'Ashoka Samrat',genre:'scifi',year:2015,rating:8.2,type:'series',badge:'SERIES',yt:'1PkA4lFnUG8',poster:'https://image.tmdb.org/t/p/w500/znkKMWvlIzeJwHSe36BHTwtownc.jpg',watchUrl:"",downloadUrl:"",desc:"The legendary story of Emperor Ashoka — his rise from a fierce warrior to one of India's greatest rulers."},
];

const heroIds=[29,7,26,1,9];
const heroMovies=heroIds.map(id=>movies.find(m=>m.id===id));
const top10ids=[29,7,26,2,9,3,23,16,30,12];
const top10=top10ids.map(id=>movies.find(m=>m.id===id));
let watchlist=JSON.parse(localStorage.getItem('mf_wl')||'[]');
let currentModalId=null;
let slide=0,barInt,barPct=0,heroTimer;
const SLIDE_DUR=6000;

function buildHero(){
  const hero=document.getElementById('hero');
  const dotsEl=document.getElementById('hero-dots');
  heroMovies.forEach((m,i)=>{
    const el=document.createElement('div');
    el.className='hero-slide'+(i===0?' active':'');
    const s='★'.repeat(Math.round(m.rating/2))+'☆'.repeat(5-Math.round(m.rating/2));
    el.innerHTML=`<div class="hero-bg" style="background-image:url('${m.poster}')"></div>
      <div class="hero-content">
        <div class="hero-badges"><span class="hb hb-g">${m.genre.toUpperCase()}</span><span class="hb hb-t">${m.type==='series'?'TV Series':'Movie'}</span><span class="hb hb-y">${m.year}</span></div>
        <div class="hero-title">${m.title}</div>
        <div class="hero-stars">${s} <span>${m.rating}/10</span></div>
        <p class="hero-desc">${m.desc}</p>
        <div class="hero-btns"><button class="btn btn-watch" onclick="openMoviePage(${m.id})">▶ Watch Trailer</button><button class="btn btn-info" onclick="openMoviePage(${m.id})">ℹ More Info</button></div>
      </div>`;
    hero.insertBefore(el,dotsEl);
    const dot=document.createElement('div');
    dot.className='hdot'+(i===0?' active':'');
    dot.onclick=()=>goSlide(i);
    dotsEl.appendChild(dot);
  });
  startHeroTimer();
}

function goSlide(n){
  document.querySelectorAll('.hero-slide').forEach((s,i)=>s.classList.toggle('active',i===n));
  document.querySelectorAll('.hdot').forEach((d,i)=>d.classList.toggle('active',i===n));
  slide=n; resetBar(); clearInterval(heroTimer); heroTimer=setInterval(()=>goSlide((slide+1)%heroMovies.length),SLIDE_DUR);
}
function startHeroTimer(){resetBar();clearInterval(heroTimer);heroTimer=setInterval(()=>goSlide((slide+1)%heroMovies.length),SLIDE_DUR);}
function resetBar(){
  clearInterval(barInt);barPct=0;
  const bar=document.getElementById('hero-bar');
  bar.style.transition='none';bar.style.width='0%';
  setTimeout(()=>{bar.style.transition='width 0.1s linear';},20);
  barInt=setInterval(()=>{barPct+=100/(SLIDE_DUR/100);if(barPct>=100)barPct=0;bar.style.width=barPct+'%';},100);
}

function cardHTML(m){
  const bc={HD:'badge-hd',NEW:'badge-new',SERIES:'badge-series','4K':'badge-4k'}[m.badge]||'badge-hd';
  const inWL=watchlist.includes(m.id);
  return `<div class="movie-card" onclick="openMoviePage(${m.id})">
    <div class="card-poster">
      <img src="${m.poster}" alt="${m.title}" loading="lazy" onerror="this.src='https://placehold.co/340x510/181824/00c8ff?text=${encodeURIComponent(m.title)}'">
      <div class="card-overlay"><div class="play-circle"><svg width="20" height="20" fill="#000" viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21"/></svg></div></div>
      <div class="card-badges"><span class="badge ${bc}">${m.badge}</span></div>
      <div class="card-rating">⭐ ${m.rating}</div>
      <button class="card-wl ${inWL?'saved':''}" onclick="event.stopPropagation();toggleWL(${m.id},this)">${inWL?'♥':'♡'}</button>
    </div>
    <div class="card-info">
      <div class="card-title">${m.title}</div>
      <div class="card-meta"><span>${m.year}</span><span class="ctag">${m.genre}</span>${m.type==='series'?'<span>Series</span>':''}</div>
    </div>
  </div>`;
}

function renderGrid(el,list){el.innerHTML=list.length?list.map(cardHTML).join(''):'<div class="empty"><div class="empty-icon">🎬</div><p>No movies found.</p></div>';}
function renderRow(el,list){el.innerHTML=list.map(cardHTML).join('');}

// Build the home page like a streaming catalogue: one horizontal row per category.
function buildHomeCategories(){
  const host=document.getElementById('home-category-rows');
  const categories=[
    {key:'movie',title:'🎬 Movies',items:movies.filter(m=>m.type==='movie')},
    {key:'series',title:'📺 TV Series',items:movies.filter(m=>m.type==='series')},
    {key:'action',title:'💥 Action & Adventure',items:movies.filter(m=>m.genre==='action')},
    {key:'drama',title:'🎭 Drama',items:movies.filter(m=>m.genre==='drama')},
    {key:'comedy',title:'😂 Comedy',items:movies.filter(m=>m.genre==='comedy')},
    {key:'horror',title:'👻 Horror',items:movies.filter(m=>m.genre==='horror')},
    {key:'thriller',title:'🕵️ Thriller',items:movies.filter(m=>m.genre==='thriller')},
    {key:'romance',title:'❤️ Romance',items:movies.filter(m=>m.genre==='romance')},
    {key:'animation',title:'✨ Animation',items:movies.filter(m=>m.genre==='animation')},
    {key:'scifi',title:'🚀 Sci-Fi',items:movies.filter(m=>m.genre==='scifi')}
  ];
  host.innerHTML=categories.filter(c=>c.items.length).map(c=>`<section class="category-section"><div class="section"><div class="section-header"><div class="section-title">${c.title}</div><span class="see-all" onclick="${c.key==='movie'?'showTab(\'movies\')':c.key==='series'?'showTab(\'series\')':`filterGenre(\'${c.key}\')`}">See all →</span></div></div><div class="movie-row">${c.items.map(cardHTML).join('')}</div></section>`).join('');
}

let curGenre='';
function filterGenre(g,btn){
  curGenre=g;
  document.querySelectorAll('.genre-pill').forEach(p=>p.classList.remove('active'));
  if(btn)btn.classList.add('active');
  document.getElementById('grid-label').textContent=g?`🎬 ${g.charAt(0).toUpperCase()+g.slice(1)} Movies`:'🎬 All Movies & Series';
  renderGrid(document.getElementById('main-grid'),g?movies.filter(m=>m.genre===g):movies);
}

function showTab(t){
  document.getElementById('movie-page').classList.remove('active');
  document.body.classList.remove('movie-page-open');
  document.getElementById('movie-trailer').innerHTML='';
  document.title='Mushlam Films – Movies & Series';
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
  document.getElementById('tab-'+t).classList.add('active');
  const nav=document.getElementById('nav-'+t);
  if(nav)nav.classList.add('active');
  if(t==='movies')renderGrid(document.getElementById('movies-grid'),movies.filter(m=>m.type==='movie'));
  else if(t==='series')renderGrid(document.getElementById('series-grid'),movies.filter(m=>m.type==='series'));
  else if(t==='top10'){buildTop10();renderGrid(document.getElementById('rated-grid'),[...movies].sort((a,b)=>b.rating-a.rating));}
  else if(t==='watchlist')renderWatchlist();
  window.scrollTo({top:0,behavior:'smooth'});
}

function buildTop10(){
  document.getElementById('top10-row').innerHTML=top10.map((m,i)=>`
    <div class="top10-card" onclick="openMoviePage(${m.id})">
      <div class="top10-num">${i+1}</div>
      <div class="top10-poster"><img src="${m.poster}" alt="${m.title}" loading="lazy"></div>
    </div>`).join('');
}

function toggleWL(id,btn){
  const idx=watchlist.indexOf(id);
  if(idx===-1){watchlist.push(id);if(btn){btn.textContent='♥';btn.classList.add('saved');}showToast('Added to My List','ok');}
  else{watchlist.splice(idx,1);if(btn){btn.textContent='♡';btn.classList.remove('saved');}showToast('Removed from My List','warn');if(document.getElementById('tab-watchlist').classList.contains('active'))renderWatchlist();}
  localStorage.setItem('mf_wl',JSON.stringify(watchlist));
  if(currentModalId===id)refreshModalWL();
}
function toggleWLModal(){if(currentModalId===null)return;toggleWL(currentModalId,null);refreshModalWL();}
function refreshModalWL(){const btn=document.getElementById('modal-wl');const inWL=watchlist.includes(currentModalId);btn.textContent=inWL?'♥ Saved':'♡ Add to My List';btn.classList.toggle('saved',inWL);}
function renderWatchlist(){const grid=document.getElementById('wl-grid');const empty=document.getElementById('wl-empty');const list=movies.filter(m=>watchlist.includes(m.id));if(!list.length){grid.innerHTML='';empty.style.display='block';}else{empty.style.display='none';renderGrid(grid,list);}}


// Enable a movie button only when you have added its URL in the movie list.
function setMovieLink(elementId, url, label) {
  const link = document.getElementById(elementId);
  link.textContent = label;
  if (url && url.trim()) {
    link.href = url.trim();
    link.classList.remove('link-disabled');
    link.removeAttribute('aria-disabled');
    link.tabIndex = 0;
  } else {
    link.href = '#';
    link.classList.add('link-disabled');
    link.setAttribute('aria-disabled', 'true');
    link.tabIndex = -1;
  }
}

// ============================================================
// DEDICATED MOVIE WATCH PAGE (trailer + related films)
// ============================================================
function getTrailerEmbedUrl(movie) {
  // Trailer playback uses only the YouTube video ID stored in movie.yt.
  const videoId = String(movie.yt || '').trim();

  // A valid YouTube video ID contains exactly 11 URL-safe characters.
  if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) return '';

  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
}

function openMoviePage(id) {
  const m = movies.find(movie => movie.id === id);
  if (!m) return;
  closeModal();
  document.body.classList.add('movie-page-open');
  const page = document.getElementById('movie-page');
  page.classList.add('active');

  const trailer = getTrailerEmbedUrl(m);
  const player = document.getElementById('movie-trailer');

  // Clear the previous movie's player before loading another trailer.
  player.replaceChildren();

  if (trailer) {
    const iframe = document.createElement('iframe');
    iframe.src = trailer;
    iframe.title = `${m.title} trailer`;
    iframe.loading = 'eager';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    player.appendChild(iframe);
  } else {
    const fallback = document.createElement('div');
    fallback.className = 'trailer-empty';
    fallback.innerHTML = '<span>TRAILER NOT AVAILABLE</span><small>Add a valid 11-character YouTube ID in this movie\'s yt field.</small>';
    fallback.style.backgroundImage = `linear-gradient(0deg,#080a10,rgba(0,0,0,.15)),url("${m.poster}")`;
    player.appendChild(fallback);
  }

  document.getElementById('watch-title').textContent = m.title;
  document.getElementById('watch-quality').textContent = m.badge || 'HD';
  document.getElementById('watch-crumb-genre').textContent = (m.genre || 'movie').toUpperCase();
  document.getElementById('watch-crumb-title').textContent = m.title;
  document.getElementById('watch-description').textContent = m.desc || '';
  document.getElementById('watch-meta').innerHTML = '';
  [m.year, (m.genre || '').toUpperCase(), '⭐ ' + m.rating, m.type === 'series' ? 'TV SERIES' : 'MOVIE'].forEach(value => {
    const tag = document.createElement('span'); tag.textContent = value; document.getElementById('watch-meta').appendChild(tag);
  });
  setMovieLink('page-watch-link', m.watchUrl, '▶ Watch Full Movie');
  setMovieLink('page-download-link', m.downloadUrl, '⬇ Download');
  const wlButton = document.getElementById('page-watchlist');
  const updateWatchlistButton = () => { wlButton.textContent = watchlist.includes(m.id) ? '♥ Saved to My List' : '♡ Add to My List'; };
  updateWatchlistButton();
  wlButton.onclick = () => { toggleWL(m.id, null); updateWatchlistButton(); };

  const related = movies.filter(x => x.id !== m.id && x.genre === m.genre)
    .concat(movies.filter(x => x.id !== m.id && x.genre !== m.genre)).slice(0, 8);
  const relatedHost = document.getElementById('more-films-list');
  relatedHost.innerHTML = '';
  related.forEach(movie => {
    const card = document.createElement('article'); card.className = 'more-film'; card.tabIndex = 0; card.setAttribute('role','button');
    const poster = document.createElement('img'); poster.src = movie.poster; poster.alt = movie.title; poster.loading = 'lazy';
    const info = document.createElement('div'); info.className = 'more-film-info';
    const genre = document.createElement('span'); genre.className = 'more-film-tag'; genre.textContent = (movie.genre || 'movie').toUpperCase();
    const title = document.createElement('strong'); title.textContent = movie.title;
    const meta = document.createElement('small'); meta.textContent = `${movie.year} · ⭐ ${movie.rating}`;
    info.append(genre,title,meta); card.append(poster,info);
    card.addEventListener('click', () => openMoviePage(movie.id));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMoviePage(movie.id); } });
    relatedHost.appendChild(card);
  });
  document.title = m.title + ' | Mushlam Films';
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function closeMoviePage() {
  const page = document.getElementById('movie-page');
  if (!page) return;
  page.classList.remove('active');
  document.body.classList.remove('movie-page-open');
  document.getElementById('movie-trailer').innerHTML = '';
  document.title = 'Mushlam Films – Movies & Series';
  showTab('home');
}

function openModal(id){
  const m=movies.find(x=>x.id===id);if(!m)return;
  currentModalId=id;
  document.getElementById('modal-title').textContent=m.title;
  document.getElementById('modal-desc').textContent=m.desc;
  document.getElementById('modal-tags').innerHTML=`<span class="mtag">${m.year}</span><span class="mtag">${m.genre.toUpperCase()}</span><span class="mtag">⭐ ${m.rating}</span><span class="mtag">${m.type==='series'?'TV Series':'Movie'}</span><span class="mtag">${m.badge}</span>`;
  // Show the poster in the details window; full movie links are opened separately.
  document.getElementById('modal-video').innerHTML=`<img src="${m.poster}" alt="${m.title} poster">`;
  setMovieLink('watch-link', m.watchUrl, '▶ Watch Full Movie');
  setMovieLink('download-link', m.downloadUrl, '⬇ Download');
  refreshModalWL();
  document.getElementById('modal').classList.add('open');
  document.body.classList.add('modal-open');
}
function closeModal(){document.getElementById('modal').classList.remove('open');document.getElementById('modal-video').innerHTML='';document.body.classList.remove('modal-open');currentModalId=null;}
document.getElementById('modal').addEventListener('click',e=>{if(e.target===document.getElementById('modal'))closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

let sTO;
function doSearch(q){
  const box=document.getElementById('search-results');
  clearTimeout(sTO);
  if(!q.trim()){box.style.display='none';return;}
  sTO=setTimeout(()=>{
    const res=movies.filter(m=>m.title.toLowerCase().includes(q.toLowerCase())||m.genre.toLowerCase().includes(q.toLowerCase())).slice(0,7);
    if(!res.length){box.style.display='none';return;}
    box.style.display='block';
    box.innerHTML=res.map(m=>`<div class="sr-item" onclick="openMoviePage(${m.id});document.getElementById('search-results').style.display='none';document.getElementById('globalSearch').value=''">
      <div class="sr-thumb"><img src="${m.poster}" alt="${m.title}" loading="lazy"></div>
      <div><div class="sr-title">${m.title}</div><div class="sr-sub">${m.year} · ${m.genre} · ⭐ ${m.rating}</div></div>
    </div>`).join('');
  },220);
}
document.addEventListener('click',e=>{if(!e.target.closest('#search-results')&&!e.target.closest('.nav-search'))document.getElementById('search-results').style.display='none';});

function showToast(msg,type='info'){const t=document.getElementById('toast');t.textContent=msg;t.className='show t-'+type;setTimeout(()=>t.className='',2600);}
window.addEventListener('scroll',()=>{document.getElementById('btt').classList.toggle('vis',window.scrollY>500);});

buildHero();
renderRow(document.getElementById('trending-row'),top10.slice(0,9));
buildHomeCategories();
renderGrid(document.getElementById('main-grid'),movies);
setTimeout(()=>showToast('🎬 Welcome to Mushlam Films!','info'),1000);

// Do not navigate when a movie link has not been configured yet.
document.addEventListener('click', function (event) {
  const link = event.target.closest('.link-disabled');
  if (link) {
    event.preventDefault();
    showToast('Add this movie link in script.js first.', 'warn');
  }
});
