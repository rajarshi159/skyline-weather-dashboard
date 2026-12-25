const $ = id => document.getElementById(id)
const paths = {
 search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
 target:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M12 1v4m0 14v4M1 12h4m14 0h4M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 calendar:'M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18M8 15h1m5 0h1',
 left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',
 refresh:'M21 4v6h-6M3 20v-6h6M4 9a9 9 0 0 1 17 1M3 14a9 9 0 0 0 17 1',
 drop:'M12 2Q5 11 5 15a7 7 0 0 0 14 0Q19 11 12 2ZM9 15q0 3 3 3',
 wind:'M2 8h10a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M3 16h6a3 3 0 1 1-3 3',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 rise:'M2 18h20M5 21h14M6 15a6 6 0 0 1 12 0M12 8V1M9 4l3-3 3 3M2 10l2 2m16 0 2-2',
 set:'M2 18h20M5 21h14M6 15a6 6 0 0 1 12 0M12 1v6M9 4l3 3 3-3M2 10l2 2m16 0 2-2',
 rain:'M6 16a5 5 0 0 1 0-10 7 7 0 0 1 13 3q6 4 0 7M9 15l-2 5m7-5-2 7m6-3-1 2'
}
function icon(name){
 return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[name]}"/></svg>`
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
function describe(c,day){
 if(c<4)return [day?'Sunny':'Clear sky','Mostly clear','Partly cloudy','Overcast'][c]
 if(c<50)return 'Foggy'
 if(c<60)return 'Drizzle'
 if(c<70)return 'Rain'
 if(c<80||c===85||c===86)return 'Snow'
 return c<90?'Showers':'Thunderstorms'
}
function weather(c,day=1,size=34){
 const label=describe(c,day)
 let shape=day?'<circle cx="20" cy="20" r="12" fill="#ffbf47"/><circle cx="18" cy="18" r="9" fill="#ffcf56"/>':'<path d="M26 6a15 15 0 1 0 9 23A18 18 0 0 1 26 6" fill="#ffe29a"/>'
 if(c>0){
 shape=c<3?'<g transform="translate(14 -1) scale(.67)">'+shape+'</g>':''
 shape+='<path fill="#e0e6ff" d="M10 30a7 7 0 0 1-1-14 10 10 0 0 1 19 1 6.5 6.5 0 1 1 2 13Z"/><path d="M5 28q12 0 19-7 9-5 12 3 0 6-7 6H10Z" fill="#b8c6ee"/>'
 if(c>=90)shape+='<path fill="#ffbf47" d="M20 22h7l-6 8h4l-10 10 3-9h-4Z"/>'
 else if(c>=50)shape+='<path stroke="'+(label==='Snow'?'white':'#79bcff')+'" stroke-width="3" stroke-linecap="round" d="M13 32l-2 4m10-4-2 5m10-5-2 4"/>'
 else if(c>=40)shape+='<path stroke="#abb1ca" stroke-width="2" d="M6 33h24m-20 4h23"/>'
 }
 return `<svg role="img" aria-label="${label}" width="${size}" height="${size}" viewBox="0 0 40 40"><title>${label}</title>${shape}</svg>`
}
let city={name:'Kolkata, India',latitude:22.56263,longitude:88.36304}
let data,offset=0,us=false,request=0
const degrees=n=>Math.round(us?n*1.8+32:n)+'°'
const time=s=>s?new Date(s+'Z').toLocaleTimeString('en-US',{timeZone:'UTC',hour:'numeric',minute:'2-digit'}):'—'
function drawHours(){
 const h=data.hourly
 const count=innerWidth<650?5:8
 const start=Math.max(0,h.time.findLastIndex(t=>t<=data.current.time))
 offset=Math.min(offset,24-count)
 const items=Array.from({length:count},(_,i)=>start+offset+i)
 $('prev').disabled=!offset
 $('next').disabled=offset+count>=24
 const values=items.map(i=>i===start?data.current.temperature_2m:h.temperature_2m[i])
 const lo=Math.min(...values),range=Math.max(2,Math.max(...values)-lo)
 const points=values.map((v,i)=>[(i+.5)*100/count,46-36*(v-lo)/range])
 let line='M'+points[0]
 points.slice(1).forEach(([x,y],i)=>{
 const [a,b]=points[i],mid=(a+x)/2
 line+=' C'+[mid,b,mid,y,x,y]
 })
 $('hours').innerHTML='<div class="hourgrid">'+items.map((i,j)=>`<div>${i===start?'Now':time(h.time[i]).replace(':00','')}${i===start?weather(data.current.weather_code,data.current.is_day,38):weather(h.weather_code[i],h.is_day[i],38)}<b>${degrees(values[j])}</b></div>`).join('')+`</div>
 <svg class="chart" aria-hidden="true"><defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#a38aff" stop-opacity=".42"/><stop offset="1" stop-color="#a38aff" stop-opacity="0"/></linearGradient></defs>
 <svg viewBox="0 0 100 60" preserveAspectRatio="none"><path fill="url(#fill)" d="${line}V60H${points[0][0]}Z"/><path d="${line}" fill="none" stroke="#ac95ff" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>${points.map(([x,y])=>`<circle cx="${x}%" cy="${y}" r="3.5" fill="#191e31" stroke="#c1abff" stroke-width="2"/>`).join('')}</svg>`
}
function render(){
 const {current:c,daily:d}=data
 const day=new Date(c.time+'Z').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'})
 $('place').textContent=city.name
 $('local').textContent=day+'  •  '+time(c.time)+' local time'
 $('temp').textContent=degrees(c.temperature_2m)+(us?'F':'C')
 $('condition').innerHTML=weather(c.weather_code,c.is_day)+describe(c.weather_code,c.is_day)
 $('feels').textContent='Feels like '+degrees(c.apparent_temperature)
 $('range').textContent='↑ '+degrees(d.temperature_2m_max[0])+'   ↓ '+degrees(d.temperature_2m_min[0])
 $('updated').textContent='Updated '+time(c.time)
 $('metric').setAttribute('aria-pressed',!us)
 $('imperial').setAttribute('aria-pressed',us)
 drawHours()
 const min=Math.min(...d.temperature_2m_min),span=Math.max(1,Math.max(...d.temperature_2m_max)-min)
 $('days').innerHTML=d.time.map((t,i)=>{
 const low=d.temperature_2m_min[i],high=d.temperature_2m_max[i]
 const label=i?new Date(t).toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'}):'Today'
 return `<div class="row"><span>${label}</span>${weather(d.weather_code[i])}<small>${degrees(low)}</small><div class="track"><div style="margin-left:${100*(low-min)/span}%;width:${100*(high-low)/span}%"></div></div><b>${degrees(high)}</b></div>`
 }).join('')
 const metrics=[['drop','Humidity',c.relative_humidity_2m+'%'],['wind','Wind speed',Math.round(c.wind_speed_10m*(us?.621371:1))+(us?' mph':' km/h')],['sun','UV index',c.uv_index],['rain','Rain chance',d.precipitation_probability_max[0]+'%'],['rise','Sunrise',time(d.sunrise[0])],['set','Sunset',time(d.sunset[0])]]
 $('metrics').innerHTML=metrics.map(([symbol,name,value])=>`<div class="tile"><div class="label">${icon(symbol)}${name}</div><b>${value}</b></div>`).join('')
 document.querySelector('main').hidden=false
}
async function get(url,params){
 const response=await fetch(url+'?'+new URLSearchParams(params),{signal:AbortSignal.timeout(15000)})
 if(!response.ok)throw Error(response.status)
 return response.json()
}
async function load(target){
 const id=++request
 $('status').textContent='Updating weather…'
 try{
 const forecast=await get('https://api.open-meteo.com/v1/forecast',{
 latitude:target.latitude,longitude:target.longitude,timezone:'auto',
 current:'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day,wind_speed_10m,uv_index',
 hourly:'temperature_2m,weather_code,is_day',
 daily:'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max'
 })
 if(id!==request)return
 city=target
 data=forecast
 offset=0
 render()
 $('status').textContent=''
 }catch(e){
 if(id!==request)return
 $('status').innerHTML='Weather unavailable. '+(data?'Showing previous results. ':'')+'<button>Retry</button>'
 $('status').querySelector('button').onclick=()=>load(target)
 }
}
let timer,sequence=0
function closeMenu(){
 clearTimeout(timer)
 sequence++
 $('results').hidden=true
}
async function search(submit){
 closeMenu()
 const q=$('query').value.trim(),seq=sequence
 const menu=$('results')
 if(q.length<2&&!submit)return
 menu.hidden=false
 menu.textContent='Searching…'
 try{
 const {results=[]}=await get('https://geocoding-api.open-meteo.com/v1/search',{name:q,count:6,language:'en'})
 if(seq!==sequence)return
 menu.textContent=results.length?'':'No cities found. Try another spelling.'
 for(const {name,country,admin1,latitude,longitude} of results){
 const button=document.createElement('button')
 button.type='button'
 button.textContent=[...new Set([name,admin1,country].filter(Boolean))].join(', ')
 button.onclick=()=>{
 closeMenu()
 $('query').value=''
 load({name:[name,country].filter(Boolean).join(', '),latitude,longitude})
 }
 menu.append(button)
 }
 if(submit&&results.length)menu.firstChild.click()
 }catch{
 if(seq===sequence)menu.textContent='Search unavailable. Please try again.'
 }
}
$('query').oninput=()=>{closeMenu();timer=setTimeout(()=>search(false),350)}
$('search').onsubmit=e=>{e.preventDefault();search(true)}
document.addEventListener('click',e=>{if(!$('search').contains(e.target))closeMenu()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
$('locate').onclick=()=>{
 const fail=()=>$('status').textContent='Location unavailable. Allow location access or search for your city.'
 if(!navigator.geolocation)return fail()
 $('status').textContent='Finding your location…'
 navigator.geolocation.getCurrentPosition(({coords})=>load({name:'My location',latitude:coords.latitude.toFixed(3),longitude:coords.longitude.toFixed(3)}),fail,{timeout:10000})
}
$('refresh').onclick=()=>load(city)
$('prev').onclick=()=>{offset=Math.max(0,offset-(innerWidth<650?5:8));drawHours()}
$('next').onclick=()=>{offset+=innerWidth<650?5:8;drawHours()}
for(const id of ['metric','imperial'])$(id).onclick=()=>{
 us=id==='imperial'
 if(data)render()
}
window.addEventListener('resize',()=>{if(data)drawHours()})
setInterval(()=>{if(!document.hidden&&data)load(city)},900000)
load(city)
