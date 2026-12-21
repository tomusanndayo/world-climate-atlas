const classes = [
["Af","熱帯雨林気候","#16864a","A 熱帯"],["Am","熱帯モンスーン気候","#48a85b","A 熱帯"],["Aw","サバナ気候","#b8b832","A 熱帯"],["As","夏季乾燥型サバナ気候","#d0c64c","A 熱帯"],
["BWh","暑熱砂漠気候","#d77a35","B 乾燥帯"],["BWk","寒冷砂漠気候","#c99b65","B 乾燥帯"],["BSh","暑熱ステップ気候","#d9a84c","B 乾燥帯"],["BSk","寒冷ステップ気候","#b7a16c","B 乾燥帯"],
["Csa","地中海性気候（暑夏）","#b64f55","C 温帯"],["Csb","地中海性気候（温夏）","#ce7b80","C 温帯"],["Csc","地中海性気候（冷夏）","#dc9a9d","C 温帯"],["Cwa","温帯冬季少雨（暑夏）","#4d9bba","C 温帯"],["Cwb","温帯冬季少雨（温夏）","#72b2c8","C 温帯"],["Cwc","温帯冬季少雨（冷夏）","#9acbd5","C 温帯"],["Cfa","温暖湿潤気候","#3e83b6","C 温帯"],["Cfb","西岸海洋性気候","#6a9ac2","C 温帯"],["Cfc","冷涼な西岸海洋性気候","#9bb9d0","C 温帯"],
["Dsa","冷帯夏季乾燥（暑夏）","#7656a6","D 冷帯・亜寒帯"],["Dsb","冷帯夏季乾燥（温夏）","#8a73b8","D 冷帯・亜寒帯"],["Dsc","冷帯夏季乾燥（冷夏）","#a294c8","D 冷帯・亜寒帯"],["Dsd","冷帯夏季乾燥（寒冬）","#b8add8","D 冷帯・亜寒帯"],["Dwa","冷帯冬季少雨（暑夏）","#4c6da8","D 冷帯・亜寒帯"],["Dwb","冷帯冬季少雨（温夏）","#6e87b9","D 冷帯・亜寒帯"],["Dwc","冷帯冬季少雨（冷夏）","#91a5cb","D 冷帯・亜寒帯"],["Dwd","冷帯冬季少雨（寒冬）","#b0bdd8","D 冷帯・亜寒帯"],["Dfa","冷帯湿潤（暑夏）","#4d82a0","D 冷帯・亜寒帯"],["Dfb","冷帯湿潤（温夏）","#6b98b0","D 冷帯・亜寒帯"],["Dfc","亜寒帯気候","#8bb0c2","D 冷帯・亜寒帯"],["Dfd","亜寒帯気候（寒冬）","#b0c8d2","D 冷帯・亜寒帯"],["ET","ツンドラ気候","#a5aeb5","E 寒帯"],["EF","氷雪気候","#e7edf0","E 寒帯"]
];
const byCode = Object.fromEntries(classes.map(c=>[c[0],c]));
const cities = [
["東京","日本","JP",35.6762,139.6503,"Cfa"],["札幌","日本","JP",43.0618,141.3545,"Dfb"],["那覇","日本","JP",26.2124,127.6809,"Cfa"],
["シンガポール","シンガポール","SG",1.3521,103.8198,"Af"],["カイロ","エジプト","EG",30.0444,31.2357,"BWh"],["ロンドン","イギリス","GB",51.5072,-0.1276,"Cfb"],
["ローマ","イタリア","IT",41.9028,12.4964,"Csa"],["ニューヨーク","アメリカ合衆国","US",40.7128,-74.006,"Cfa"],["ロサンゼルス","アメリカ合衆国","US",34.0522,-118.2437,"Csa"],
["シドニー","オーストラリア","AU",-33.8688,151.2093,"Cfa"],["ナイロビ","ケニア","KE",-1.2921,36.8219,"Cwb"],["レイキャビク","アイスランド","IS",64.1466,-21.9426,"Cfc"],
["リオデジャネイロ","ブラジル","BR",-22.9068,-43.1729,"Aw"],["モスクワ","ロシア","RU",55.7558,37.6173,"Dfb"],["デリー","インド","IN",28.6139,77.209,"BSh"],
["バンクーバー","カナダ","CA",49.2827,-123.1207,"Cfb"],["ウランバートル","モンゴル","MN",47.9184,106.9177,"BSk"],["ドバイ","アラブ首長国連邦","AE",25.2048,55.2708,"BWh"]
];
const map = L.map('map',{worldCopyJump:true,zoomControl:true}).setView([20,10],2);
// 実際のケッペン・ガイガー気候区分を表示
const climateOverlay = L.imageOverlay(
  './data/koppen-climate.png',
  [[-90, -180], [90, 180]],
  {
    opacity: 0.85,
    interactive: false
  }
);

climateOverlay.addTo(map);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; OpenStreetMap contributors'}).addTo(map);
const markers = [];
let countryNames = {};
let selectedCountry = null;
const countryDialog = document.getElementById('countryDialog');
const cityDialog = document.getElementById('cityDialog');
const legendDialog = document.getElementById('legendDialog');
const memo = document.getElementById('countryMemo');
const storeKey = 'wca-country-notes-v1';
const getNotes=()=>{try{return JSON.parse(localStorage.getItem(storeKey)||'{}')}catch{return {}}};
const saveNotes=n=>localStorage.setItem(storeKey,JSON.stringify(n));

function openCountry(name,code){
  selectedCountry={name,code:code||name};
  document.getElementById('countryTitle').textContent=name;
  memo.value=getNotes()[selectedCountry.code]||'';
  document.getElementById('saveStatus').textContent='';
  countryDialog.showModal();
}
function openCity(c){
  document.getElementById('cityTitle').textContent=c[0];
  document.getElementById('cityCode').textContent=c[5];
  const cl=byCode[c[5]];
  document.getElementById('cityClimate').textContent=cl?cl[1]:'区分データなし';
  document.getElementById('cityCountry').textContent=c[1];
  cityDialog.showModal();
}
function addMarkers(){
  cities.forEach(c=>{
    const cl=byCode[c[5]];
    const icon=L.divIcon({className:'',html:`<div class="city-marker" style="background:${cl[2]}"></div>`,iconSize:[16,16],iconAnchor:[8,8]});
    const marker=L.marker([c[3],c[4]],{icon}).bindTooltip(`${c[0]} · ${c[5]}`);
    marker.on('click',()=>openCity(c)); marker.addTo(map); markers.push({marker,city:c});
  });
}
function renderLegend(){
  const root=document.getElementById('legendList');root.innerHTML='';
  ['A 熱帯','B 乾燥帯','C 温帯','D 冷帯・亜寒帯','E 寒帯'].forEach(group=>{
    const title=document.createElement('div');title.className='legend-group';title.textContent=group;root.append(title);
    classes.filter(c=>c[3]===group).forEach(c=>{
      const row=document.createElement('div');row.className='legend-row';
      row.innerHTML=`<span class="swatch" style="background:${c[2]}"></span><b>${c[0]}</b><span>${c[1]}</span>`;root.append(row);
    });
  });
}
const filter=document.getElementById('climateFilter');
classes.forEach(c=>{const o=document.createElement('option');o.value=c[0];o.textContent=`${c[0]} — ${c[1]}`;filter.append(o)});
function updateMarkers(){
  const q=document.getElementById('search').value.trim().toLowerCase(),cl=filter.value;
  markers.forEach(({marker,city})=>{
    const match=(!cl||city[5]===cl)&&(!q||city[0].toLowerCase().includes(q)||city[1].toLowerCase().includes(q));
    if(match&&!map.hasLayer(marker))marker.addTo(map);else if(!match&&map.hasLayer(marker))map.removeLayer(marker);
  });
}
filter.addEventListener('change',updateMarkers);document.getElementById('search').addEventListener('input',updateMarkers);
document.getElementById('legendToggle').addEventListener('click',()=>legendDialog.showModal());
document.getElementById('saveMemo').addEventListener('click',()=>{
  if(!selectedCountry)return;const n=getNotes();const v=memo.value.trim();
  if(v)n[selectedCountry.code]=v;else delete n[selectedCountry.code];
  saveNotes(n);document.getElementById('saveStatus').textContent='保存しました ✓';
});
document.getElementById('deleteMemo').addEventListener('click',()=>{
  if(!selectedCountry)return;const n=getNotes();delete n[selectedCountry.code];saveNotes(n);memo.value='';document.getElementById('saveStatus').textContent='メモを削除しました';
});
renderLegend();addMarkers();

// 国境データを読み込み、国をタップしてメモを開く。
// Natural Earth由来のGeoJSON。外部データ取得に失敗しても都市マーカーとメモは使えます。
fetch('https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson')
 .then(r=>{if(!r.ok)throw new Error('country data unavailable');return r.json()})
 .then(data=>{
   L.geoJSON(data,{style:{color:'#526e7b',weight:0.65,fillColor:'#8ca7ad',fillOpacity:0.06},
     onEachFeature:(feature,layer)=>{
       const p=feature.properties||{};
       const name=p.ADMIN||p.name||p.NAME||'国・地域';
       const code=p.ISO_A3||p.ADM0_A3||p.iso_a3||name;
       layer.bindTooltip(name);
       layer.on('click',()=>openCountry(name,code));
     }}).addTo(map);
 }).catch(()=>console.info('国境データは読み込めませんでした。'));
if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
