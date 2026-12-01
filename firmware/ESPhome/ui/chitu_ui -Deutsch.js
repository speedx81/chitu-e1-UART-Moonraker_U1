function initChitu(){
// Chitu E1 S3 / Embedded dashboard (ES Module, included via web_server.js_include)
const APP_ID='chitu-app';
if(!document.getElementById(APP_ID)){
  const root=document.createElement('section');root.id=APP_ID;
  root.innerHTML=`
  <div class="shell">
    <header class="hdr"><div><div class="brand">CHITU E1</div><small>DUAL FILAMENT DRYER</small></div><div class="online"><span id="conn-dot" class="dot"></span><span id="conn-text">Verbinde …</span></div></header>
    <nav class="page-nav" aria-label="Seiten"><button type="button" class="action selected" id="page-status">Übersicht</button><button type="button" class="action" id="page-settings">⚙ Einstellungen</button></nav>
    <div id="status-page">
    <div class="shell-card">
      <nav class="tabbar" aria-label="Kammerauswahl"><button class="tab selected" data-zone="0"><span class="mini">1</span>KAMMER 1</button><button class="tab" data-zone="1"><span class="mini">2</span>KAMMER 2</button></nav>
      <div class="body"><div class="zone-caption"><span id="zone-title">Kammer 1 · Filamenttrocknung</span><span id="running-pill" class="pill">Unbekannt</span></div>
        <div class="metrics">
          <div class="metric"><div class="k"><span class="red">●</span> TEMPERATUR · IST</div><div class="v" id="temp-now">—<span class="unit">°C</span></div></div>
          <div class="metric"><div class="k"><span class="blue">◆</span> LUFTFEUCHTIGKEIT</div><div class="v" id="hum-now">—<span class="unit">%</span></div></div>
        </div>
        <div class="readings">
          <div class="reading editable" id="card-target" title="Klicken zum Ändern der Solltemperatur"><label>Solltemperatur</label><div id="target-display"><b id="temp-target">— °C</b></div></div>
          <div class="reading editable" id="card-timer" title="Klicken zum Ändern der Laufzeit"><label>Eingestellte Laufzeit</label><div id="timer-display" class="reading-row"><b id="timer-value">—:—:—</b><span class="reading-ist" id="timer-ist">Ist: —:—:—</span></div></div>
        </div>
        <div class="stop-test-controls" role="group" aria-label="Kammersteuerung">
          <button type="button" class="action" id="btn-toggle-play" title="Play / Pause Toggle"><span id="toggle-icon" aria-hidden="true">▶</span><small id="toggle-label">Play</small></button>
          <button type="button" class="action stop-primary" id="btn-stop-zone" title="Kammer stoppen (M6051)"><span aria-hidden="true">■</span><small>Stop</small></button>
          <button type="button" class="action" id="btn-set-manual" title="Eingegebene Werte an Chitu uebergeben (M6050)"><span aria-hidden="true">▶</span><small>Setzen</small></button>
        </div>
        <div id="stop-feedback" class="err" role="status" aria-live="polite"></div>
        <div class="info"><button class="action" id="refresh-top">↻ Aktualisieren</button></div><div class="info"><span>Behälter erkannt: <b id="box-state">—</b></span><span>Gerätebetrieb: <b id="run-state">—</b></span></div>
      </div>
    </div>
    <div class="panel mr-panel"><h3>SNAPMAKER U1 · Druckauftrag</h3>
      <div class="mr-grid">
        <div><span>Druckzustand</span><b id="mr-print-state">—</b></div>
        <div><span>Schätzung</span><b id="mr-estimated">—</b></div>
        <div><span>Planungsstatus</span><b id="mr-bridge-status">—</b></div>
      </div>
      <div class="mr-file" id="mr-print-file">Keine Datei</div>
      <p class="subtle">Bei mehreren aktiven Spulen pro Kammer gilt das kühlere Material; bei einem Toolhead dessen Material. Bei Einzelkammer-Auftrag läuft die zweite Kammer 30 min bei 35 °C.</p>
      <div class="mr-grid"><div><span>Kammer 1 · K0 (<span id="plan0-ths">T2, T3</span>)</span><b id="plan0">—</b><label>Zuschlag (min)<input id="mr-bonus" type="number" min="0" max="60" value="15"></label></div><div><span>Kammer 2 · K1 (<span id="plan1-ths">T0, T1</span>)</span><b id="plan1">—</b><label>Zuschlag (min)<input id="mr-bonus1" type="number" min="0" max="60" value="15"></label></div></div>
      <button class="action" id="mr-save" disabled>Zuschläge auf ESP speichern</button><div class="err" id="mr-feedback"></div><p id="mr-connection" class="subtle">—</p>
    </div>
    <details class="panel" open><summary>UART-Protokoll &amp; Terminal (letzte 20 Telegramme)</summary>
      <pre id="uart-log" style="white-space:pre-wrap;overflow-wrap:anywhere">—</pre>
      <div class="uart-cmd-bar">
        <input id="uart-cmd-input" type="text" placeholder="UART-Befehl an ESP32 senden, z. B. M6050 P0 I65 T120 oder M105" autocomplete="off" spellcheck="false">
        <button type="button" class="action" id="uart-cmd-send">Senden</button>
      </div>
      <div id="uart-cmd-feedback" class="err" role="status" aria-live="polite"></div>
    </details>
    </div>
    <section id="settings-page" class="panel" hidden>
      <h3>Druckerverbindung &amp; Automatik · Moonraker</h3>
      <p>IP-Adresse des Druckers oder lokaler Hostname, nicht die Adresse des Chitu.</p>
      <form id="mr-settings-form">
        <div class="connection-fields">
          <div class="formgroup"><label for="mr-host">Drucker-IP / Hostname</label><input id="mr-host" placeholder="10.10.10.xxx" maxlength="90" required autocomplete="off" spellcheck="false"></div>
          <div class="formgroup"><label for="mr-port">Port</label><input id="mr-port" type="number" min="1" max="65535" step="1" value="7125" required></div>
        </div>
        <div class="formgrid" style="margin-bottom:14px">
          <div class="formgroup"><label for="mr-abort-timeout">Abbruch-Timeout (min, 0–240)</label><input id="mr-abort-timeout" type="number" min="0" max="240" step="1" value="30"></div>
          <div class="formgroup"><label for="mr-chamber-delay">Kammer-Verzögerung (s, 1–60)</label><input id="mr-chamber-delay" type="number" min="1" max="60" step="1" value="3"></div>
          <div class="formgroup"><label for="mr-poll-rate">Pollrate (s, 3–300)</label><input id="mr-poll-rate" type="number" min="3" max="300" step="1" value="15"></div>
        </div>
        <div class="formgrid" style="margin-bottom:14px">
          <div class="formgroup"><label><input id="mr-auto-enable" type="checkbox" checked style="width:auto;margin-right:8px">Moonraker-Automatismus aktiv</label></div>
          <div class="formgroup"><label><input id="mr-persist-enable" type="checkbox" checked style="width:auto;margin-right:8px">Wiederherstellung nach WLAN-/ESP-Neustart</label></div>
        </div>

        <h3>Toolhead-Zuordnung · Kammer je Toolhead</h3>
        <p>Frei festlegen, welche Trocknerkammer an welchem Toolhead hängt (1 = Kammer 1, 2 = Kammer 2, 0 = keine).</p>
        <div class="toolhead-grid">
          <div class="formgroup"><label for="th-map-0">T0</label><select id="th-map-0"><option value="1">Kammer 1</option><option value="2">Kammer 2</option><option value="0">Keine</option></select></div>
          <div class="formgroup"><label for="th-map-1">T1</label><select id="th-map-1"><option value="1">Kammer 1</option><option value="2">Kammer 2</option><option value="0">Keine</option></select></div>
          <div class="formgroup"><label for="th-map-2">T2</label><select id="th-map-2"><option value="1">Kammer 1</option><option value="2">Kammer 2</option><option value="0">Keine</option></select></div>
          <div class="formgroup"><label for="th-map-3">T3</label><select id="th-map-3"><option value="1">Kammer 1</option><option value="2">Kammer 2</option><option value="0">Keine</option></select></div>
        </div>

        <div class="settings-actions"><button class="action" id="mr-config-save" type="submit" disabled>Speichern</button><button class="action" id="mr-test" type="button" disabled>Verbindung testen</button></div>
      </form>
      <p class="subtle">Gespeichert auf dem ESP32: <b id="mr-current-endpoint">—</b> · Toolhead-Map: <b id="th-map-summary">T0:K2 · T1:K2 · T2:K1 · T3:K1</b></p>
      <p class="subtle">Moonraker: <b id="mr-settings-status">—</b></p>
      <div id="mr-config-feedback" class="err" role="status" aria-live="polite"></div>
    </section>
    <div class="footer"><span id="stamp">Noch keine Messwerte</span><div><button id="refresh">Anzeige aktualisieren</button></div></div>
  </div>`;
  document.body.append(root);
  const $=id=>document.getElementById(id);
  const zoneData=[{},{}];
  const chamberUi=[
    {draftTemp:null,draftMins:null,istSecs:null,paused:false,wasActive:false},
    {draftTemp:null,draftMins:null,istSecs:null,paused:false,wasActive:false}
  ];
  let activeZone=0,lastSuccess=0;
  let editingField=null;
  const plans=[null,null];
  const defaultToolheadMap=[2,2,1,1];
  let savedToolheadMap=[...defaultToolheadMap];

  function parseToolheadMap(raw){
    const parts=String(raw||'').split(':').map(s=>Number(s.trim()));
    if(parts.length>=4&&parts.every(n=>Number.isInteger(n)&&n>=0&&n<=2)){
      return [0,1,2,3].map(i=>parts[i]!==undefined?parts[i]:1);
    }
    return [...defaultToolheadMap];
  }
  function formatToolheadSummary(map){
    return map.map((ch,idx)=>`T${idx}:${ch===0?'—':'K'+ch}`).join(' · ');
  }
  function updateChamberToolheadLabels(map){
    for(let ch=1;ch<=2;ch++){
      const ths=[];
      for(let i=0;i<4;i++)if(map[i]===ch)ths.push('T'+i);
      const el=$('plan'+(ch-1)+'-ths');
      if(el)el.textContent=ths.length?ths.join(', '):'keiner';
    }
  }
  function applyToolheadMap(raw){
    const parsed=parseToolheadMap(raw);
    savedToolheadMap=parsed;
    window.chituToolheadMap=parsed;
    for(let i=0;i<4;i++){
      const el=$('th-map-'+i);
      if(el)el.value=String(parsed[i]);
    }
    $('th-map-summary').textContent=formatToolheadSummary(parsed);
    updateChamberToolheadLabels(parsed);
  }
  applyToolheadMap(defaultToolheadMap.join(':'));

  const moonrakerEntities=[
    ['text_sensor','Drucker Status','mr-print-state'],
    ['text_sensor','Drucker Datei','mr-print-file'],
    ['text_sensor','Drucker Chitu Planung','mr-bridge-status'],
    ['sensor','Drucker Schaetzung','mr-estimated'],
    ['text_sensor','Plan Kammer 1','plan0'],['text_sensor','Plan Kammer 2','plan1'],['text_sensor','Moonraker Verbindung','mr-connection'],['text_sensor','UART Protokoll','uart-log']
  ];
  const ent=[
    ['sensor','Kammer 1 Temperatur',0,'temp'],['sensor','Kammer 2 Temperatur',1,'temp'],
    ['sensor','Kammer 1 Luftfeuchtigkeit',0,'hum'],['sensor','Kammer 2 Luftfeuchtigkeit',1,'hum'],
    ['sensor','Kammer 1 Solltemperatur',0,'target'],['sensor','Kammer 2 Solltemperatur',1,'target'],
    ['sensor','Kammer 1 Laufzeit eingestellt',0,'mins'],['sensor','Kammer 2 Laufzeit eingestellt',1,'mins'],
    ['binary_sensor','Kammer 1 Behaelter erkannt',0,'box'],['binary_sensor','Kammer 2 Behaelter erkannt',1,'box'],
    ['binary_sensor','Kammer 1 aktiv',0,'running'],['binary_sensor','Kammer 2 aktiv',1,'running']
  ];
  const url=(domain,name)=>'/'+domain+'/'+encodeURIComponent(name);
  const nice=(v)=>Number.isFinite(v)?Math.round(v):'—';
  const hmsFromMins=(mins)=>{
    if(!Number.isFinite(mins))return '—:—:—';
    const totalSecs=Math.max(0,Math.round(mins*60));
    const h=Math.floor(totalSecs/3600);
    const m=Math.floor((totalSecs%3600)/60);
    const s=totalSecs%60;
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  };
  const hmsFromSecs=(secs)=>{
    if(!Number.isFinite(secs))return '—:—:—';
    const totalSecs=Math.max(0,Math.round(secs));
    const h=Math.floor(totalSecs/3600);
    const m=Math.floor((totalSecs%3600)/60);
    const s=totalSecs%60;
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  };
  const safeVal=(v)=>v===null||v===undefined?NaN:Number(v);

  function syncChamberFromTelemetry(z){
    const zd=zoneData[z],ui=chamberUi[z];
    if(Number.isFinite(zd.target)&&ui.draftTemp===null)ui.draftTemp=Math.round(zd.target);
    if(Number.isFinite(zd.mins)&&ui.draftMins===null)ui.draftMins=Math.round(zd.mins);
    if(zd.running===true){
      ui.wasActive=true;
      if(Number.isFinite(zd.mins)){
        const minsSecs=Math.round(zd.mins*60);
        if(ui.istSecs===null||ui.istSecs>minsSecs)ui.istSecs=minsSecs;
      }
    }else if(zd.running===false){
      if(ui.istSecs!==null&&ui.istSecs<=0){
        ui.paused=false;
        ui.wasActive=false;
        ui.istSecs=Number.isFinite(zd.mins)?0:null;
      }
    }
  }

  function advanceIstTimeOnPoll(){
    for(let z=0;z<2;z++){
      const zd=zoneData[z],ui=chamberUi[z];
      if(zd.running===true&&!ui.paused){
        if(Number.isFinite(zd.mins)){
          if(ui.istSecs===null)ui.istSecs=Math.round(zd.mins*60);
          else if(ui.istSecs>0)ui.istSecs=Math.max(0,ui.istSecs-5);
        }
        if(ui.istSecs!==null&&ui.istSecs<=0&&zd.running===false){
          ui.paused=false;
          ui.wasActive=false;
        }
      }
    }
  }

  function renderPlayPauseButton(z){
    const ui=chamberUi[z];
    const btn=$('btn-toggle-play'),icon=$('toggle-icon'),lbl=$('toggle-label');
    btn.classList.remove('btn-green','btn-yellow');
    if(ui.paused){
      btn.classList.add('btn-yellow');
      icon.textContent='⏸';
      lbl.textContent='Pause';
      return;
    }
    icon.textContent='▶';
    lbl.textContent='Play';
  }

  function renderEditableFields(z){
    const zd=zoneData[z],ui=chamberUi[z];
    const targetBox=$('target-display'),timerBox=$('timer-display');
    const dispTemp=ui.draftTemp!==null?ui.draftTemp:(Number.isFinite(zd.target)?Math.round(zd.target):45);
    const dispMins=ui.draftMins!==null?ui.draftMins:(Number.isFinite(zd.mins)?Math.round(zd.mins):60);

    if(editingField==='target'){
      targetBox.innerHTML=`<input id="inline-temp-input" class="inline-edit" type="number" min="35" max="70" step="1" value="${dispTemp}">`;
      const inp=$('inline-temp-input');
      inp.focus();inp.select();
      const commit=()=>{
        const v=Math.max(35,Math.min(70,Math.round(Number(inp.value)||dispTemp)));
        ui.draftTemp=v;
        editingField=null;
        render();
      };
      inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commit();}else if(e.key==='Escape'){editingField=null;render();}});
      inp.addEventListener('blur',commit);
    }else{
      const shownTarget=Number.isFinite(zd.target)?Math.round(zd.target):dispTemp;
      const suffix=ui.draftTemp!==null&&Number.isFinite(zd.target)&&ui.draftTemp!==Math.round(zd.target)?` (neu: ${ui.draftTemp} °C)`:'';
      targetBox.innerHTML=`<b id="temp-target">${shownTarget} °C</b><span class="reading-ist">${suffix}</span>`;
    }

    if(editingField==='mins'){
      timerBox.className='';
      timerBox.innerHTML=`<input id="inline-mins-input" class="inline-edit" type="number" min="1" max="5999" step="1" value="${dispMins}">`;
      const inp=$('inline-mins-input');
      inp.focus();inp.select();
      const commit=()=>{
        const v=Math.max(1,Math.min(5999,Math.round(Number(inp.value)||dispMins)));
        ui.draftMins=v;
        editingField=null;
        render();
      };
      inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commit();}else if(e.key==='Escape'){editingField=null;render();}});
      inp.addEventListener('blur',commit);
    }else{
      timerBox.className='reading-row';
      const shownMins=Number.isFinite(zd.mins)?Math.round(zd.mins):dispMins;
      const istVal=ui.istSecs!==null?hmsFromSecs(ui.istSecs):(Number.isFinite(zd.mins)?hmsFromMins(zd.mins):'—:—:—');
      const draftNote=ui.draftMins!==null&&Number.isFinite(zd.mins)&&ui.draftMins!==Math.round(zd.mins)?` · Entwurf ${ui.draftMins}m`:'';
      timerBox.innerHTML=`<b id="timer-value">${hmsFromMins(shownMins)}</b><span class="reading-ist" id="timer-ist">Ist: ${istVal}${draftNote}</span>`;
    }
  }

  function render(){
    const z=zoneData[activeZone];
    $('zone-title').textContent=`Kammer ${activeZone+1} · Filamenttrocknung`;
    $('temp-now').innerHTML=`${nice(z.temp)}<span class="unit">°C</span>`;
    $('hum-now').innerHTML=`${nice(z.hum)}<span class="unit">%</span>`;
    $('box-state').textContent=z.box===undefined?'—':(z.box?'Ja':'Nein');
    $('run-state').textContent=z.running===undefined?'—':(z.running?'Aktiv':'Inaktiv');
    $('running-pill').textContent=z.running===undefined?'Unbekannt':(z.running?'Trocknung aktiv':'Inaktiv');
    $('running-pill').classList.toggle('active',Boolean(z.running));
    renderEditableFields(activeZone);
    renderPlayPauseButton(activeZone);
    [...document.querySelectorAll('#chitu-app .tab')].forEach(t=>t.classList.toggle('selected',Number(t.dataset.zone)===activeZone));

    const age=Date.now()-lastSuccess;
    const online=connected&&lastSuccess&&age<40000;
    $('conn-dot').classList.toggle('good',Boolean(online));
    $('conn-text').textContent=online?'UART-Daten aktuell':'Keine aktuellen Daten';
    $('stamp').textContent=lastSuccess?`Letzte Statusabfrage: ${new Date(lastSuccess).toLocaleTimeString('de-DE')}`:'Warte auf ESPHome';
  }

  let stream=null, connected=false;
  const entityId=(domain,name)=>domain+'-'+name;
  const matches=(id,domain,name)=>id===entityId(domain,name)||id===domain+'/'+name;
  let savedBonus=null, bonusDirty=false, bonusBusy=false, awaitingBonus=null;
  function bonusButtons(){ $('mr-save').disabled=!connected||savedBonus===null||bonusBusy; }
  function applyBonus(value){
    const match=String(value).match(/^(\d{1,2}):(\d{1,2})$/);
    if(!match||Number(match[1])>60||Number(match[2])>60)return;
    savedBonus=String(value);
    if(!bonusDirty||awaitingBonus===savedBonus){$('mr-bonus').value=match[1];$('mr-bonus1').value=match[2];bonusDirty=false;}
    if(awaitingBonus===savedBonus){awaitingBonus=null;$('mr-feedback').textContent='Zuschläge vom ESP bestätigt.';}
    bonusButtons();
  }
  function applyFlags(value){
    const m=String(value).match(/^([01]):([01])$/);
    if(!m)return;
    $('mr-auto-enable').checked=(m[1]==='1');
    $('mr-persist-enable').checked=(m[2]==='1');
  }
  function renderPlans(){
    for(let z=0;z<2;z++)if(plans[z]!==null)$('plan'+z).textContent=plans[z];
  }
  let savedEndpoint=null, configDirty=false, configBusy=false, awaitingEndpoint=null;
  function configButtons(){
    $('mr-config-save').disabled=!connected||savedEndpoint===null||configBusy;
    $('mr-test').disabled=!connected||savedEndpoint===null||configBusy||configDirty;
  }
  function applyEndpoint(value){
    savedEndpoint=String(value);
    $('mr-current-endpoint').textContent=savedEndpoint.startsWith(':')?'Nicht eingerichtet':savedEndpoint;
    if(!configDirty||awaitingEndpoint===savedEndpoint){
      const split=savedEndpoint.lastIndexOf(':');
      $('mr-host').value=split<0?'':savedEndpoint.slice(0,split);
      $('mr-port').value=split<0?'7125':savedEndpoint.slice(split+1);
      configDirty=false;
    }
    if(awaitingEndpoint===savedEndpoint){
      awaitingEndpoint=null;
      $('mr-config-feedback').textContent='Einstellungen vom ESP32 bestätigt.';
    }
    configButtons();
  }
  function receive(event){
    let data; try{data=JSON.parse(event.data);}catch(e){return;}
    if(!data.id)return;
    if(matches(data.id,'text','Moonraker Zeitzuschlaege')){
      const value=data.value??data.state;if(value!==undefined&&value!==null)applyBonus(value);
    }
    if(matches(data.id,'text','Moonraker Adresse')){
      const value=data.value??data.state;
      if(value!==undefined&&value!==null)applyEndpoint(value);
    }
    if(matches(data.id,'text','Moonraker Optionen')){
      const value=data.value??data.state;
      if(value!==undefined&&value!==null)applyFlags(value);
    }
    if(matches(data.id,'text','Toolhead Kammern')){
      const value=data.value??data.state;
      if(value!==undefined&&value!==null&&!configDirty)applyToolheadMap(value);
    }
    if(matches(data.id,'number','Abbruch Timeout')){
      const v=Number(data.value??data.state);
      if(Number.isFinite(v)) $('mr-abort-timeout').value=Math.round(v);
    }
    if(matches(data.id,'number','Kammer Verzoegerung Sekunden')){
      const v=Number(data.value??data.state);
      if(Number.isFinite(v)) $('mr-chamber-delay').value=Math.round(v);
    }
    if(matches(data.id,'number','Pollrate Sekunden')){
      const v=Number(data.value??data.state);
      if(Number.isFinite(v)) $('mr-poll-rate').value=Math.round(v);
    }
    for(const [domain,name,z,k] of ent){
      if(!matches(data.id,domain,name))continue;
      if(data.value===undefined)continue;
      zoneData[z][k]=domain==='binary_sensor'?(data.value===true||data.value==='ON'):safeVal(data.value);
      syncChamberFromTelemetry(z);
      lastSuccess=Date.now();
    }
    for(const [domain,name,elem] of moonrakerEntities){
      if(matches(data.id,domain,name)&&data.value!==undefined&&data.value!==null){
        if(elem==='plan0'||elem==='plan1'){plans[Number(elem.slice(-1))]=String(data.value);renderPlans();}
        else {$(elem).textContent=(domain==='sensor'?(Number.isFinite(safeVal(data.value))?String(data.value)+' min':'—'):String(data.value));if(elem==='mr-connection')$('mr-settings-status').textContent=String(data.value);}
      }
    }
    render();
  }
  function connect(){
    if(stream)stream.close();
    stream=new EventSource('/events');
    stream.addEventListener('state',receive);
    stream.onopen=()=>{connected=true;configButtons();bonusButtons();render();};
    stream.onerror=()=>{connected=false;configButtons();bonusButtons();render();};
  }
  window.addEventListener('pagehide',()=>{if(stream)stream.close();});
  window.addEventListener('pageshow',e=>{if(e.persisted)connect();});
  for(const field of ['mr-bonus','mr-bonus1'])$(field).addEventListener('input',()=>{bonusDirty=true;});
  document.querySelectorAll('#chitu-app .tab').forEach(t=>t.addEventListener('click',()=>{editingField=null;activeZone=Number(t.dataset.zone);render();}));

  $('card-target').addEventListener('click',e=>{
    if(e.target&&e.target.tagName==='INPUT')return;
    if(editingField!=='target'){editingField='target';render();}
  });
  $('card-timer').addEventListener('click',e=>{
    if(e.target&&e.target.tagName==='INPUT')return;
    if(editingField!=='mins'){editingField='mins';render();}
  });

  async function postAction(path, msgOk, msgErr){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),5000);
    try{
      const res=await fetch(path,{method:'POST',signal:controller.signal,cache:'no-store'});
      if(!res.ok)throw Error('HTTP '+res.status);
      $('stop-feedback').textContent=msgOk;
    }catch(e){
      $('stop-feedback').textContent=`${msgErr} (${e.message})`;
    }finally{
      clearTimeout(timeout);
    }
  }

  async function refreshChamberStateFromChitu(){
    try{await settingsPost(url('button','Chitu Status abfragen')+'/press');}catch(_){}
    render();
  }

  async function sendManualValues(tempVal, minsVal){
    const z=activeZone;
    const zNum=z+1;
    const ui=chamberUi[z];
    const t=Math.max(35,Math.min(70,Math.round(Number(tempVal))));
    const m=Math.max(1,Math.min(5999,Math.round(Number(minsVal))));
    if(!Number.isFinite(t)||!Number.isFinite(m)){$('stop-feedback').textContent='Ungültige Werte.';return;}
    ui.draftTemp=t;
    ui.draftMins=m;
    ui.istSecs=m*60;
    ui.wasActive=true;
    zoneData[z].target=t;
    zoneData[z].mins=m;
    zoneData[z].running=true;
    render();
    await settingsPost(url('number',`Manuell Temperatur Kammer ${zNum}`)+'/set?value='+encodeURIComponent(t));
    await settingsPost(url('number',`Manuell Laufzeit Kammer ${zNum}`)+'/set?value='+encodeURIComponent(m));
    await postAction(url('button',`Start Manuell Kammer ${zNum}`)+'/press',`Kammer ${zNum}: M6050 (${t} °C, ${m} min) gesendet.`,'Fehler beim Senden');
    await refreshChamberStateFromChitu();
  }

  $('btn-toggle-play').addEventListener('click',async()=>{
    const z=activeZone;
    const zNum=z+1;
    const zd=zoneData[z];
    const ui=chamberUi[z];
    if(!ui.paused){
      const t=ui.draftTemp!==null?ui.draftTemp:(Number.isFinite(zd.target)?Math.round(zd.target):45);
      const m=ui.draftMins!==null?ui.draftMins:(Number.isFinite(zd.mins)?Math.round(zd.mins):60);
      ui.paused=true;
      ui.wasActive=true;
      render();
      await sendManualValues(t,m);
      ui.paused=true;
      render();
      return;
    }
    ui.paused=false;
    zoneData[z].running=false;
    render();
    await postAction(url('button',`Stopp Kammer ${zNum}`)+'/press',`Kammer ${zNum}: Pausiert (M6051).`,`Kammer ${zNum}: Pause fehlgeschlagen`);
    await refreshChamberStateFromChitu();
  });

  $('btn-stop-zone').addEventListener('click',async()=>{
    const z=activeZone;
    const zNum=z+1;
    const ui=chamberUi[z];
    ui.paused=false;
    ui.wasActive=false;
    ui.istSecs=0;
    zoneData[z].running=false;
    render();
    await postAction(url('button',`Stopp Kammer ${zNum}`)+'/press',`Kammer ${zNum}: Stopp gesendet.`,`Kammer ${zNum}: Stopp fehlgeschlagen`);
    await refreshChamberStateFromChitu();
  });

  $('btn-set-manual').addEventListener('click',()=>{
    const z=activeZone;
    const zd=zoneData[z];
    const ui=chamberUi[z];
    const t=ui.draftTemp!==null?ui.draftTemp:(Number.isFinite(zd.target)&&zd.target>=35?Math.round(zd.target):45);
    const m=ui.draftMins!==null?ui.draftMins:(Number.isFinite(zd.mins)&&zd.mins>=1?Math.round(zd.mins):60);
    sendManualValues(t,m);
  });

  async function sendFreeUartCommand(){
    const inp=$('uart-cmd-input');
    const cmd=(inp.value||'').trim();
    if(!cmd){$('uart-cmd-feedback').textContent='Bitte Befehl eingeben.';return;}
    try{
      $('uart-cmd-feedback').textContent='Sende an ESP32 …';
      await settingsPost(url('text','UART Befehl')+'/set?value='+encodeURIComponent(cmd));
      await settingsPost(url('button','UART Befehl senden')+'/press');
      inp.value='';
      $('uart-cmd-feedback').textContent=`Gesendet: ${cmd}`;
      await refreshChamberStateFromChitu();
    }catch(e){
      $('uart-cmd-feedback').textContent=`Fehler beim Senden: ${e.message}`;
    }
  }
  $('uart-cmd-send').addEventListener('click',sendFreeUartCommand);
  $('uart-cmd-input').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();sendFreeUartCommand();}});

  $('refresh').addEventListener('click',()=>{advanceIstTimeOnPoll();connect();$('stamp').textContent='Statusstream wird neu verbunden';});
  $('refresh-top').addEventListener('click',()=> $('refresh').click());
  $('mr-save').addEventListener('click',async()=>{
    if(bonusBusy||!connected)return;
    try{
      const values=['mr-bonus','mr-bonus1'].map(field=>{const raw=$(field).value;const v=Number(raw);if(!/^\d+$/.test(raw)||!Number.isInteger(v)||v<0||v>60)throw Error('Zuschlag 0–60 min');return v;});
      const value=values.join(':');
      if(value===savedBonus){bonusDirty=false;$('mr-feedback').textContent='Zuschläge unverändert.';return;}
      bonusBusy=true;awaitingBonus=value;bonusButtons();
      await settingsPost(url('text','Moonraker Zeitzuschlaege')+'/set?value='+encodeURIComponent(value));
      if(awaitingBonus!==null)$('mr-feedback').textContent='Warte auf Bestätigung per SSE.';
    }catch(e){awaitingBonus=null;$('mr-feedback').textContent=e.message;}
    finally{bonusBusy=false;bonusButtons();}
  });
  function showSettings(show){
    $('status-page').hidden=show;$('settings-page').hidden=!show;
    $('page-status').classList.toggle('selected',!show);$('page-settings').classList.toggle('selected',show);
  }
  $('page-status').addEventListener('click',()=>showSettings(false));
  $('page-settings').addEventListener('click',()=>showSettings(true));
  const settingsFields=[
    'mr-host','mr-port','mr-abort-timeout','mr-chamber-delay','mr-poll-rate',
    'mr-auto-enable','mr-persist-enable',
    'th-map-0','th-map-1','th-map-2','th-map-3'
  ];
  for(const field of settingsFields){
    $(field).addEventListener('input',()=>{configDirty=true;configButtons();});
    $(field).addEventListener('change',()=>{configDirty=true;configButtons();});
  }
  function endpointInput(){
    const host=$('mr-host').value.trim(),port=Number($('mr-port').value);
    const oct=host.split('.');
    const ipv4=oct.length===4&&oct.every(x=>/^\d{1,3}$/.test(x)&&Number(x)<=255)&&
      (Number(oct[0])===10||(Number(oct[0])===172&&Number(oct[1])>=16&&Number(oct[1])<=31)||(Number(oct[0])===192&&Number(oct[1])===168));
    const local=/^[a-zA-Z0-9][a-zA-Z0-9.-]*\.local$/.test(host);
    if(!ipv4&&!local)throw Error('Bitte private IPv4-Adresse oder .local-Hostname eingeben.');
    if(!Number.isInteger(port)||port<1||port>65535)throw Error('Port muss zwischen 1 und 65535 liegen.');
    return host+':'+port;
  }
  async function settingsPost(path){
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),5000);
    try{const response=await fetch(path,{method:'POST',signal:controller.signal,cache:'no-store'});if(!response.ok)throw Error('HTTP '+response.status);}
    finally{clearTimeout(timeout);}
  }
  $('mr-settings-form').addEventListener('submit',async e=>{
    e.preventDefault();if(configBusy)return;
    try{
      const endpoint=endpointInput();
      const abortTo=Number($('mr-abort-timeout').value);
      const chamberDelay=Number($('mr-chamber-delay').value);
      const pollRate=Number($('mr-poll-rate').value);
      if(!Number.isInteger(abortTo)||abortTo<0||abortTo>240)throw Error('Abbruch-Timeout 0–240 min');
      if(!Number.isInteger(chamberDelay)||chamberDelay<1||chamberDelay>60)throw Error('Kammer-Verzögerung 1–60 s');
      if(!Number.isInteger(pollRate)||pollRate<3||pollRate>300)throw Error('Pollrate 3–300 s');
      const flags=($('mr-auto-enable').checked?'1':'0')+':'+($('mr-persist-enable').checked?'1':'0');
      const thMap=[0,1,2,3].map(i=>Number($('th-map-'+i).value));
      const thMapStr=thMap.join(':');

      configBusy=true;awaitingEndpoint=endpoint;configButtons();
      $('mr-config-feedback').textContent='Speichere Einstellungen …';
      await settingsPost(url('text','Moonraker Adresse')+'/set?value='+encodeURIComponent(endpoint));
      await settingsPost(url('number','Abbruch Timeout')+'/set?value='+encodeURIComponent(abortTo));
      await settingsPost(url('number','Kammer Verzoegerung Sekunden')+'/set?value='+encodeURIComponent(chamberDelay));
      await settingsPost(url('number','Pollrate Sekunden')+'/set?value='+encodeURIComponent(pollRate));
      await settingsPost(url('text','Moonraker Optionen')+'/set?value='+encodeURIComponent(flags));
      try{await settingsPost(url('text','Toolhead Kammern')+'/set?value='+encodeURIComponent(thMapStr));}catch(_){}
      applyToolheadMap(thMapStr);
      configDirty=false;
      $('mr-config-feedback').textContent='Einstellungen gespeichert.';
    }catch(e){awaitingEndpoint=null;$('mr-config-feedback').textContent=e.message;}
    finally{configBusy=false;configButtons();}
  });
  $('mr-test').addEventListener('click',async()=>{
    if(configBusy||configDirty)return;
    configBusy=true;configButtons();
    try{await settingsPost(url('button','Moonraker Verbindung testen')+'/press');$('mr-config-feedback').textContent='Abfrage angefordert. Ergebnis erscheint unter Moonraker.';}
    catch(e){$('mr-config-feedback').textContent=e.message;}
    finally{configBusy=false;configButtons();}
  });
  connect();render();
  setInterval(()=>{advanceIstTimeOnPoll();render();},5000);
}
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", initChitu, {once:true}); else initChitu();