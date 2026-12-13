/* Edit this array to add your artwork. One object = one grid tile.
   image: "./brand_assests/your-file.jpg" displays artwork.
   If image is omitted, a clearly marked temporary placeholder appears.
   category must match a filter id below. */
const visualProjects = [
  {title:"SiderAL — New Year Campaign",category:"social-media",label:"Social Media",image:"./visual-design-assets/SiderAL Campaign Poster.png",alt:"SiderAL Chinese New Year promotional poster"},
  {title:"L’ERBOLARIO — New Year",category:"social-media",label:"Social Media",image:"./visual-design-assets/L'ERBOLARIO New Year Poster.png",alt:"L’ERBOLARIO Chinese New Year skincare poster"},
  {title:"Dr. Vranjes — Women’s Day",category:"social-media",label:"Social Media",image:"./visual-design-assets/Womens Day Poster.png",alt:"Dr. Vranjes Women's Day promotional poster"},
  {title:"Casamorati — Lira & Mefisto",category:"social-media",label:"Social Media",image:"./visual-design-assets/Casamorati.png",alt:"Casamorati Chinese New Year fragrance social media campaign showing Lira and Mefisto Gentiluomo"},
  {title:"CooKit — Brand Illustration",category:"freelance",label:"Freelance",image:"./visual-design-assets/CooKit Brand Illustration.png",alt:"CooKit food delivery app branding illustrations and packaging"},
  {title:"KIKS Magazine — Editorial Illustration",category:"freelance",label:"Freelance",image:"./visual-design-assets/Editorial Illustration - KIKS Magazine.png",alt:"KIKS Magazine editorial illustrations showing two colourful outdoor scenes and their compositions"},
  {title:"Branding — add work",category:"branding",label:"Branding",symbol:"✳",color:"#B62824",ink:"#FAEFE0"},
  {title:"Illustration — add work",category:"illustration",label:"Illustration",symbol:"❋",color:"#A6B5AC"},
  {title:"Posters & Print — add work",category:"posters-print",label:"Posters & Print",symbol:"▥",color:"#D6A587"},
  {title:"Personal Projects — add work",category:"personal-projects",label:"Personal Projects",symbol:"✺",color:"#D3C69C"}
];

const categoryTiles = [
  {title:'Social Media', category:'social-media', symbol:'◈', color:'#B62824', ink:'#FAEFE0'},
  {title:'Freelance', category:'freelance', symbol:'◒', color:'#B8C1A8'},
  {title:'Branding', category:'branding', symbol:'✳', color:'#D6A587'},
  {title:'Illustration', category:'illustration', symbol:'❋', color:'#A6B5AC'},
  {title:'Posters & Print', category:'posters-print', symbol:'▥', color:'#D3C69C'},
  {title:'Personal Projects', category:'personal-projects', symbol:'✺', color:'#C6B48C'}
];

const grid = document.getElementById('visual-grid');
const filters = [...document.querySelectorAll('.visual-filter')];
const count = document.getElementById('visual-count');
const viewer = document.getElementById('visual-lightbox');
const viewerContent = document.getElementById('visual-lightbox-content');
const viewerTitle = document.getElementById('visual-lightbox-title');
const viewerCategory = document.getElementById('visual-lightbox-category');
const viewerIndex = document.getElementById('visual-lightbox-index');
let shown = [...visualProjects];
let activeIndex = 0;
let lastFocus;

function placeholder(project){
  const art = document.createElement('div');
  art.className = 'visual-placeholder';
  art.style.setProperty('--art-ink',project.ink || '#2A3A2A');
  const symbol = document.createElement('span');
  symbol.className = 'visual-placeholder-symbol';
  symbol.textContent = project.symbol || '✳';
  const note = document.createElement('span');
  note.className = 'visual-placeholder-caption';
  note.textContent = 'Artwork coming soon';
  art.append(symbol,note);
  return art;
}
function artwork(project){
  if(!project.image) return placeholder(project);
  const image = document.createElement('img');
  image.src = project.image;
  image.alt = project.alt || project.title;
  image.loading = 'lazy';
  image.onerror = () => image.replaceWith(placeholder(project));
  return image;
}
function render(category='all'){
  shown = category === 'all' ? [] : visualProjects.filter(p=>p.category===category);
  grid.replaceChildren();
  if (category === 'all') {
    categoryTiles.forEach(tile=>{
      const card=document.createElement('article'); card.className='visual-card visual-category-card';
      const button=document.createElement('button'); button.type='button'; button.className='visual-card-btn';
      button.setAttribute('aria-label',`Explore ${tile.title}`);
      const art=document.createElement('div'); art.className='visual-card-art'; art.style.setProperty('--art-bg',tile.color);
      const symbol=document.createElement('span'); symbol.className='visual-category-symbol'; symbol.textContent=tile.symbol;
      symbol.style.color=tile.ink || '#2A3A2A'; art.append(symbol);
      const info=document.createElement('div'); info.className='visual-card-info';
      const title=document.createElement('h2'); title.className='visual-card-title'; title.textContent=tile.title;
      const arrow=document.createElement('span'); arrow.className='visual-card-arrow'; arrow.setAttribute('aria-hidden','true'); arrow.textContent='↗';
      info.append(title,arrow); button.append(art,info); card.append(button); grid.append(card);
      button.addEventListener('click',()=>render(tile.category));
    });
  }
  shown.forEach((project,index)=>{
    const card=document.createElement('article');card.className='visual-card';if(project.image)card.classList.add('visual-card--poster');
    const button=document.createElement('button');button.type='button';button.className='visual-card-btn';
    button.setAttribute('aria-label',`View ${project.title}`);
    const art=document.createElement('div');art.className='visual-card-art';art.style.setProperty('--art-bg',project.color||'#C6B48C');art.appendChild(artwork(project));
    const info=document.createElement('div');info.className='visual-card-info';
    const text=document.createElement('div');
    const title=document.createElement('h2');title.className='visual-card-title';title.textContent=project.title;
    const cat=document.createElement('p');cat.className='visual-card-category';cat.textContent=project.label;
    const arrow=document.createElement('span');arrow.className='visual-card-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';
    text.append(title,cat);info.append(text,arrow);button.append(art,info);card.append(button);grid.append(card);
    button.addEventListener('click',()=>openViewer(index,button));
  });
  count.textContent=category === 'all' ? `${categoryTiles.length} categories` : `${shown.length} ${shown.length===1?'piece':'pieces'}`;
  filters.forEach(f=>{const on=f.dataset.filter===category;f.classList.toggle('active',on);f.setAttribute('aria-pressed',String(on));});
}
function openViewer(index,trigger){
  if(!shown.length)return;
  if(trigger)lastFocus=trigger;
  activeIndex=(index+shown.length)%shown.length;
  const p=shown[activeIndex];
  viewerContent.replaceChildren(artwork(p));
  viewerTitle.textContent=p.title;
  viewerCategory.textContent=p.label;
  viewerIndex.textContent=`${activeIndex+1} / ${shown.length}`;
  viewer.hidden=false;viewer.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  document.getElementById('visual-lightbox-close').focus();
}
function closeViewer(){
  viewer.hidden=true;viewer.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  if(lastFocus?.isConnected)lastFocus.focus();
}
filters.forEach(f=>f.addEventListener('click',()=>render(f.dataset.filter)));
document.getElementById('visual-lightbox-close').addEventListener('click',closeViewer);
document.getElementById('visual-prev').addEventListener('click',()=>openViewer(activeIndex-1));
document.getElementById('visual-next').addEventListener('click',()=>openViewer(activeIndex+1));
viewer.addEventListener('click',e=>{if(e.target===viewer)closeViewer();});
document.addEventListener('keydown',e=>{
  if(viewer.hidden)return;
  if(e.key==='Escape')closeViewer();
  if(e.key==='ArrowLeft')openViewer(activeIndex-1);
  if(e.key==='ArrowRight')openViewer(activeIndex+1);
  if(e.key==='Tab'){
    const items=[...viewer.querySelectorAll('button')];
    const first=items[0],last=items[items.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
});

render();
