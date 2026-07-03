// Weather App — usa Open-Meteo (sem chave) + Geocoding API
const GEO_API  = 'https://geocoding-api.open-meteo.com/v1/search';
const WX_API   = 'https://api.open-meteo.com/v1/forecast';
const RECENT_KEY = 'guidev-weather-recent';

const WX_CODES = {
  0:{desc:'Céu limpo',icon:'☀️',bg:'sunny'},
  1:{desc:'Principalmente limpo',icon:'🌤️',bg:'sunny'},
  2:{desc:'Parcialmente nublado',icon:'⛅',bg:'cloudy'},
  3:{desc:'Nublado',icon:'☁️',bg:'cloudy'},
  45:{desc:'Neblina',icon:'🌫️',bg:'cloudy'},
  48:{desc:'Neblina com geada',icon:'🌫️',bg:'cloudy'},
  51:{desc:'Garoa leve',icon:'🌦️',bg:'rainy'},
  53:{desc:'Garoa moderada',icon:'🌦️',bg:'rainy'},
  55:{desc:'Garoa intensa',icon:'🌧️',bg:'rainy'},
  61:{desc:'Chuva fraca',icon:'🌧️',bg:'rainy'},
  63:{desc:'Chuva moderada',icon:'🌧️',bg:'rainy'},
  65:{desc:'Chuva forte',icon:'⛈️',bg:'rainy'},
  71:{desc:'Neve fraca',icon:'🌨️',bg:'snow'},
  73:{desc:'Neve moderada',icon:'❄️',bg:'snow'},
  75:{desc:'Neve intensa',icon:'❄️',bg:'snow'},
  80:{desc:'Pancadas de chuva',icon:'🌦️',bg:'rainy'},
  81:{desc:'Pancadas moderadas',icon:'⛈️',bg:'rainy'},
  82:{desc:'Pancadas violentas',icon:'⛈️',bg:'rainy'},
  95:{desc:'Trovoada',icon:'⛈️',bg:'rainy'},
  99:{desc:'Trovoada c/ granizo',icon:'⛈️',bg:'rainy'},
};

const DAYS = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

function getRecent(){ return JSON.parse(localStorage.getItem(RECENT_KEY)||'[]'); }
function saveRecent(c){
  let r=getRecent().filter(x=>x!==c); r.unshift(c); r=r.slice(0,5);
  localStorage.setItem(RECENT_KEY,JSON.stringify(r)); renderRecent();
}
function renderRecent(){
  const r=getRecent();
  const wrap=document.getElementById('recent-cities');
  wrap.innerHTML=r.map(c=>`<span class="city-pill" onclick="searchCity('${c}')">📍 ${c}</span>`).join('');
}
function searchCity(c){ document.getElementById('city-input').value=c; search(); }

async function search(){
  const q=document.getElementById('city-input').value.trim();
  if(!q) return;
  showError('');
  try {
    const gRes=await fetch(`${GEO_API}?name=${encodeURIComponent(q)}&count=1&language=pt&format=json`);
    const gData=await gRes.json();
    if(!gData.results?.length) throw new Error(`Cidade "${q}" não encontrada.`);
    const city=gData.results[0];
    await fetchWeather(city.latitude,city.longitude,city.name,city.country,city.timezone);
    saveRecent(city.name+', '+city.country);
  } catch(e){ showError(e.message); }
}

async function locate(){
  if(!navigator.geolocation){ showError('Geolocalização não suportada.'); return; }
  showError('');
  navigator.geolocation.getCurrentPosition(async pos=>{
    try {
      const {latitude:lat,longitude:lon}=pos.coords;
      const gRes=await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
      const gData=await gRes.json();
      const city=gData.address.city||gData.address.town||gData.address.village||'Sua localização';
      const country=gData.address.country_code?.toUpperCase()||'';
      await fetchWeather(lat,lon,city,country,'auto');
    } catch(e){ showError('Não foi possível obter o clima da sua localização.'); }
  }, ()=>showError('Permissão de localização negada.'));
}

async function fetchWeather(lat,lon,city,country,tz){
  try {
    const url=`${WX_API}?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,weathercode,windspeed_10m,relativehumidity_2m,visibility,pressure_msl,is_day,precipitation&daily=weathercode,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum&timezone=${encodeURIComponent(tz||'auto')}&forecast_days=5&wind_speed_unit=kmh`;
    const res=await fetch(url);
    if(!res.ok) throw new Error('Erro ao buscar dados meteorológicos.');
    const d=await res.json();
    renderWeather(d,city,country);
  } catch(e){ showError(e.message); }
}

function renderWeather(d,city,country){
  const c=d.current;
  const daily=d.daily;
  const code=c.weathercode;
  const wx=WX_CODES[code]||{desc:'Desconhecido',icon:'🌡️',bg:'cloudy'};
  const isDay=c.is_day;
  const bg=isDay?wx.bg:'night';

  document.body.className=bg;
  document.getElementById('weather-main').style.display='block';
  document.getElementById('city-name').textContent=city;
  document.getElementById('city-meta').textContent=(country||'')+' · '+lat_lon_str(d.latitude,d.longitude);
  document.getElementById('temp').textContent=Math.round(c.temperature_2m)+'°C';
  document.getElementById('w-icon').textContent=isDay?wx.icon:(wx.icon==='☀️'?'🌙':wx.icon);
  document.getElementById('w-desc').textContent=wx.desc;
  document.getElementById('feels').textContent='Sensação: '+Math.round(c.apparent_temperature)+'°C';
  document.getElementById('humidity').textContent=c.relativehumidity_2m+'%';
  document.getElementById('wind').textContent=Math.round(c.windspeed_10m)+' km/h';
  document.getElementById('visibility').textContent=c.visibility>=1000?(c.visibility/1000).toFixed(1)+' km':(c.visibility+' m');
  document.getElementById('pressure').textContent=Math.round(c.pressure_msl)+' hPa';

  // Sunrise/sunset from daily
  if(daily.sunrise?.[0]){
    const sr=new Date(daily.sunrise[0]);
    const ss=new Date(daily.sunset[0]);
    document.getElementById('sunrise').textContent=sr.getHours()+':'+String(sr.getMinutes()).padStart(2,'0');
    document.getElementById('sunset').textContent=ss.getHours()+':'+String(ss.getMinutes()).padStart(2,'0');
  }

  // Local time
  try {
    document.getElementById('local-time').textContent=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
  } catch(e){}

  // 5-day forecast
  const fcRow=document.getElementById('forecast-row');
  fcRow.innerHTML=daily.time.map((t,i)=>{
    const dt=new Date(t+'T12:00:00');
    const dcx=daily.weathercode[i];
    const dw=WX_CODES[dcx]||{icon:'🌡️'};
    const isToday=i===0;
    return `<div class="fc-item${isToday?' active':''}">
      <div class="fc-day">${isToday?'Hoje':DAYS[dt.getDay()]}</div>
      <div class="fc-icon">${dw.icon}</div>
      <div class="fc-temp">${Math.round(daily.temperature_2m_max[i])}°</div>
      <div class="fc-min">${Math.round(daily.temperature_2m_min[i])}°</div>
      ${daily.precipitation_sum[i]>0?`<div style="font-size:.65rem;opacity:.6;margin-top:.2rem">💧${daily.precipitation_sum[i]}mm</div>`:''}
    </div>`;
  }).join('');

  // Air quality (simulated from available data)
  const aqItems=[
    {label:'Temperatura',val:Math.round(c.temperature_2m)+'°C',color:'#60a5fa'},
    {label:'Umidade',val:c.relativehumidity_2m+'%',color:'#34d399'},
    {label:'Precipitação',val:(c.precipitation||0)+'mm',color:'#818cf8'},
    {label:'Pressão',val:Math.round(c.pressure_msl)+' hPa',color:'#f472b6'},
  ];
  document.getElementById('aq-row').innerHTML=aqItems.map(a=>`
    <div class="aq-item">
      <div class="aq-val" style="color:${a.color}">${a.val}</div>
      <div class="aq-label">${a.label}</div>
    </div>`).join('');
}

function lat_lon_str(lat,lon){ return lat.toFixed(2)+'°, '+lon.toFixed(2)+'°'; }
function showError(msg){
  const el=document.getElementById('error-msg');
  el.textContent=msg; el.className='error-msg'+(msg?' show':'');
}

document.getElementById('city-input').addEventListener('keydown',e=>{if(e.key==='Enter')search();});
renderRecent();
// Default: Rio de Janeiro
document.getElementById('city-input').value='Rio de Janeiro';
search();
