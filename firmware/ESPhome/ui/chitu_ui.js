function initChitu(){
// Chitu E1 S3 / Embedded dashboard (ES Module, included via web_server.js_include)
const APP_ID='chitu-app';
const LANG_STORAGE_KEY='chitu_ui_lang_v1';

const I18N={
  en:{
    langName:'English',
    connecting:'Connecting …',
    pageStatus:'Overview',
    pageSettings:'⚙ Settings',
    tabChamber:'CHAMBER',
    zoneCaption:(n)=>`Chamber ${n} · Filament Dryer`,
    unknown:'Unknown',
    tempNow:'TEMPERATURE · ACTUAL',
    humNow:'HUMIDITY',
    targetTitle:'Click to change target temperature',
    targetLabel:'Target Temperature',
    timerTitle:'Click to change runtime',
    timerLabel:'Configured Runtime',
    actualPrefix:'Actual',
    playTitle:'Play / Pause Toggle',
    playLabel:'Play',
    pauseLabel:'Pause',
    stopTitle:'Stop chamber (M6051)',
    stopLabel:'Stop',
    setTitle:'Send entered values to Chitu (M6050)',
    setLabel:'Set',
    refreshTop:'↻ Refresh',
    boxDetected:'Container detected:',
    deviceOp:'Device operation:',
    yes:'Yes',
    no:'No',
    active:'Active',
    inactive:'Inactive',
    dryingActive:'Drying active',
    mrHeading:'SNAPMAKER U1 · Print Job',
    mrState:'Print state',
    mrEstimate:'Estimate',
    mrPlanStatus:'Planning status',
    mrNoFile:'No file',
    mrHint:'With multiple active spools per chamber, the cooler material applies; with one toolhead, its material applies. For single-chamber jobs, the second chamber runs for 30 min at 35 °C.',
    mrChamber1Label:(ths)=>`Chamber 1 · K0 (${ths})`,
    mrChamber2Label:(ths)=>`Chamber 2 · K1 (${ths})`,
    mrBonusLabel:'Bonus (min)',
    mrSaveBonus:'Save bonuses to ESP',
    uartSummary:'UART Protocol & Terminal (last 20 messages)',
    uartPlaceholder:'Send UART command to ESP32, e.g. M6050 P0 I65 T120 or M105',
    uartSend:'Send',
    uartDownload:'Download Log (.txt)',
    uartClear:'Clear Log',
    uartDownloading:(p,tot)=>`Loading log (${p}/${tot}) …`,
    uartDownloaded:(bytes)=>`UART log downloaded (${bytes} bytes).`,
    uartCleared:'Session UART log cleared.',
    settingsHeading:'Printer Connection & Automation · Moonraker',
    settingsDesc:'IP address of the printer or local hostname, not the address of the Chitu.',
    hostLabel:'Printer IP / Hostname',
    hostPlaceholder:'10.10.10.xxx',
    portLabel:'Port',
    abortTimeoutLabel:'Abort Timeout (min, 0–240)',
    chamberDelayLabel:'Chamber Delay (s, 1–60)',
    pollRateLabel:'Poll Rate (s, 3–300)',
    autoEnableLabel:'Moonraker automation enabled',
    persistEnableLabel:'Restore after Wi-Fi / ESP reboot',
    langSectionHeading:'Language · Interface',
    langSectionDesc:'Switch UI language between English and German. English is the default on first use.',
    langSelectLabel:'UI Language',
    thHeading:'Toolhead Assignment · Chamber per Toolhead',
    thDesc:'Freely define which dryer chamber is assigned to which toolhead (1 = Chamber 1, 2 = Chamber 2, 0 = none).',
    thOption1:'Chamber 1',
    thOption2:'Chamber 2',
    thOption0:'None',
    thNone:'none',
    saveBtn:'Save',
    testBtn:'Test connection',
    savedEspLabel:'Saved on ESP32:',
    thMapLabel:'Toolhead Map:',
    mrLabel:'Moonraker:',
    noMeasurementsYet:'No measurements yet',
    refreshDisplay:'Refresh display',
    uartCurrent:'UART data current',
    noCurrentData:'No current data',
    lastPoll:(t)=>`Last status poll: ${t}`,
    waitingEsphome:'Waiting for ESPHome',
    streamReconnecting:'Status stream reconnecting',
    newSuffix:(v)=>` (new: ${v} °C)`,
    draftNote:(m)=>` · Draft ${m}m`,
    bonusConfirmed:'Bonuses confirmed by ESP.',
    bonusUnchanged:'Bonuses unchanged.',
    waitingSse:'Waiting for SSE confirmation.',
    bonusRangeErr:'Bonus 0–60 min',
    configConfirmed:'Settings confirmed by ESP32.',
    savingSettings:'Saving settings …',
    settingsSaved:'Settings saved.',
    testRequested:'Query requested. Result appears under Moonraker.',
    invalidValues:'Invalid values.',
    sentOk:(z,t,m)=>`Chamber ${z}: M6050 (${t} °C, ${m} min) sent.`,
    sendErr:'Error sending',
    pausedOk:(z)=>`Chamber ${z}: Paused (M6051).`,
    pauseErr:(z)=>`Chamber ${z}: Pause failed`,
    stoppedOk:(z)=>`Chamber ${z}: Stop sent.`,
    stopErr:(z)=>`Chamber ${z}: Stop failed`,
    enterCmd:'Please enter a command.',
    sendingEsp:'Sending to ESP32 …',
    sentCmd:(cmd)=>`Sent: ${cmd}`,
    sendCmdErr:(msg)=>`Error sending: ${msg}`,
    hostPortErr:'Please enter a private IPv4 address or .local hostname.',
    portRangeErr:'Port must be between 1 and 65535.',
    abortRangeErr:'Abort timeout 0–240 min',
    delayRangeErr:'Chamber delay 1–60 s',
    pollRangeErr:'Poll rate 3–300 s',
    locale:'en-US'
  },
  de:{
    langName:'Deutsch',
    connecting:'Verbinde …',
    pageStatus:'Übersicht',
    pageSettings:'⚙ Einstellungen',
    tabChamber:'KAMMER',
    zoneCaption:(n)=>`Kammer ${n} · Filamenttrocknung`,
    unknown:'Unbekannt',
    tempNow:'TEMPERATUR · IST',
    humNow:'LUFTFEUCHTIGKEIT',
    targetTitle:'Klicken zum Ändern der Solltemperatur',
    targetLabel:'Solltemperatur',
    timerTitle:'Klicken zum Ändern der Laufzeit',
    timerLabel:'Eingestellte Laufzeit',
    actualPrefix:'Ist',
    playTitle:'Play / Pause Toggle',
    playLabel:'Play',
    pauseLabel:'Pause',
    stopTitle:'Kammer stoppen (M6051)',
    stopLabel:'Stop',
    setTitle:'Eingegebene Werte an Chitu uebergeben (M6050)',
    setLabel:'Setzen',
    refreshTop:'↻ Aktualisieren',
    boxDetected:'Behälter erkannt:',
    deviceOp:'Gerätebetrieb:',
    yes:'Ja',
    no:'Nein',
    active:'Aktiv',
    inactive:'Inaktiv',
    dryingActive:'Trocknung aktiv',
    mrHeading:'SNAPMAKER U1 · Druckauftrag',
    mrState:'Druckzustand',
    mrEstimate:'Schätzung',
    mrPlanStatus:'Planungsstatus',
    mrNoFile:'Keine Datei',
    mrHint:'Bei mehreren aktiven Spulen pro Kammer gilt das kühlere Material; bei einem Toolhead dessen Material. Bei Einzelkammer-Auftrag läuft die zweite Kammer 30 min bei 35 °C.',
    mrChamber1Label:(ths)=>`Kammer 1 · K0 (${ths})`,
    mrChamber2Label:(ths)=>`Kammer 2 · K1 (${ths})`,
    mrBonusLabel:'Zuschlag (min)',
    mrSaveBonus:'Zuschläge auf ESP speichern',
    uartSummary:'UART-Protokoll & Terminal (letzte 20 Telegramme)',
    uartPlaceholder:'UART-Befehl an ESP32 senden, z. B. M6050 P0 I65 T120 oder M105',
    uartSend:'Senden',
    uartDownload:'Log herunterladen (.txt)',
    uartClear:'Log leeren',
    uartDownloading:(p,tot)=>`Lade Log (${p}/${tot}) …`,
    uartDownloaded:(bytes)=>`UART-Log heruntergeladen (${bytes} Bytes).`,
    uartCleared:'Session-UART-Log geleert.',
    settingsHeading:'Druckerverbindung & Automatik · Moonraker',
    settingsDesc:'IP-Adresse des Druckers oder lokaler Hostname, nicht die Adresse des Chitu.',
    hostLabel:'Drucker-IP / Hostname',
    hostPlaceholder:'10.10.10.xxx',
    portLabel:'Port',
    abortTimeoutLabel:'Abbruch-Timeout (min, 0–240)',
    chamberDelayLabel:'Kammer-Verzögerung (s, 1–60)',
    pollRateLabel:'Pollrate (s, 3–300)',
    autoEnableLabel:'Moonraker-Automatismus aktiv',
    persistEnableLabel:'Wiederherstellung nach WLAN-/ESP-Neustart',
    langSectionHeading:'Sprache · Benutzeroberfläche',
    langSectionDesc:'Sprache der Oberfläche zwischen Englisch und Deutsch umschalten. Bei der ersten Nutzung ist Englisch aktiv.',
    langSelectLabel:'Sprache',
    thHeading:'Toolhead-Zuordnung · Kammer je Toolhead',
    thDesc:'Frei festlegen, welche Trocknerkammer an welchem Toolhead hängt (1 = Kammer 1, 2 = Kammer 2, 0 = keine).',
    thOption1:'Kammer 1',
    thOption2:'Kammer 2',
    thOption0:'Keine',
    thNone:'keiner',
    saveBtn:'Speichern',
    testBtn:'Verbindung testen',
    savedEspLabel:'Gespeichert auf dem ESP32:',
    thMapLabel:'Toolhead-Map:',
    mrLabel:'Moonraker:',
    noMeasurementsYet:'Noch keine Messwerte',
    refreshDisplay:'Anzeige aktualisieren',
    uartCurrent:'UART-Daten aktuell',
    noCurrentData:'Keine aktuellen Daten',
    lastPoll:(t)=>`Letzte Statusabfrage: ${t}`,
    waitingEsphome:'Warte auf ESPHome',
    streamReconnecting:'Statusstream wird neu verbunden',
    newSuffix:(v)=>` (neu: ${v} °C)`,
    draftNote:(m)=>` · Entwurf ${m}m`,
    bonusConfirmed:'Zuschläge vom ESP bestätigt.',
    bonusUnchanged:'Zuschläge unverändert.',
    waitingSse:'Warte auf Bestätigung per SSE.',
    bonusRangeErr:'Zuschlag 0–60 min',
    configConfirmed:'Einstellungen vom ESP32 bestätigt.',
    savingSettings:'Speichere Einstellungen …',
    settingsSaved:'Einstellungen gespeichert.',
    testRequested:'Abfrage angefordert. Ergebnis erscheint unter Moonraker.',
    invalidValues:'Ungültige Werte.',
    sentOk:(z,t,m)=>`Kammer ${z}: M6050 (${t} °C, ${m} min) gesendet.`,
    sendErr:'Fehler beim Senden',
    pausedOk:(z)=>`Kammer ${z}: Pausiert (M6051).`,
    pauseErr:(z)=>`Kammer ${z}: Pause fehlgeschlagen`,
    stoppedOk:(z)=>`Kammer ${z}: Stopp gesendet.`,
    stopErr:(z)=>`Kammer ${z}: Stopp fehlgeschlagen`,
    enterCmd:'Bitte Befehl eingeben.',
    sendingEsp:'Sende an ESP32 …',
    sentCmd:(cmd)=>`Gesendet: ${cmd}`,
    sendCmdErr:(msg)=>`Fehler beim Senden: ${msg}`,
    hostPortErr:'Bitte private IPv4-Adresse oder .local-Hostname eingeben.',
    portRangeErr:'Port muss zwischen 1 und 65535 liegen.',
    abortRangeErr:'Abbruch-Timeout 0–240 min',
    delayRangeErr:'Kammer-Verzögerung 1–60 s',
    pollRangeErr:'Pollrate 3–300 s',
    locale:'de-DE'
  }
};

function loadInitialLang(){
  try{
    const saved=localStorage.getItem(LANG_STORAGE_KEY);
    if(saved==='de'||saved==='en')return saved;
  }catch(_){}
  return 'en';
}

function saveLang(lang){
  try{localStorage.setItem(LANG_STORAGE_KEY,lang);}catch(_){}
}

if(!document.getElementById(APP_ID)){
  const root=document.createElement('section');root.id=APP_ID;
  root.innerHTML=`
  <div class="shell">
    <header class="hdr"><div><div class="brand">CHITU E1</div><small>DUAL FILAMENT DRYER</small></div><div class="online"><span id="conn-dot" class="dot"></span><span id="conn-text">Connecting …</span></div></header>
    <nav class="page-nav" aria-label="Pages"><button type="button" class="action selected" id="page-status">Overview</button><button type="button" class="action" id="page-settings">⚙ Settings</button></nav>
    <div id="status-page">
    <div class="shell-card">
      <nav class="tabbar" aria-label="Chamber selection"><button class="tab selected" data-zone="0"><span class="mini">1</span><span class="tab-label">CHAMBER</span> 1</button><button class="tab" data-zone="1"><span class="mini">2</span><span class="tab-label">CHAMBER</span> 2</button></nav>
      <div class="body"><div class="zone-caption"><span id="zone-title">Chamber 1 · Filament Dryer</span><span id="running-pill" class="pill">Unknown</span></div>
        <div class="metrics">
          <div class="metric"><div class="k"><span class="red">●</span> <span id="lbl-temp-now">TEMPERATURE · ACTUAL</span></div><div class="v" id="temp-now">—<span class="unit">°C</span></div></div>
          <div class="metric"><div class="k"><span class="blue">◆</span> <span id="lbl-hum-now">HUMIDITY</span></div><div class="v" id="hum-now">—<span class="unit">%</span></div></div>
        </div>
        <div class="readings">
          <div class="reading editable" id="card-target" title="Click to change target temperature"><label id="lbl-target">Target Temperature</label><div id="target-display"><b id="temp-target">— °C</b></div></div>
          <div class="reading editable" id="card-timer" title="Click to change runtime"><label id="lbl-timer">Configured Runtime</label><div id="timer-display" class="reading-row"><b id="timer-value">—:—:—</b><span class="reading-ist" id="timer-ist">Actual: —:—:—</span></div></div>
        </div>
        <div class="stop-test-controls" role="group" aria-label="Chamber control">
          <button type="button" class="action" id="btn-toggle-play" title="Play / Pause Toggle"><span id="toggle-icon" aria-hidden="true">▶</span><small id="toggle-label">Play</small></button>
          <button type="button" class="action stop-primary" id="btn-stop-zone" title="Stop chamber (M6051)"><span aria-hidden="true">■</span><small id="stop-label">Stop</small></button>
          <button type="button" class="action" id="btn-set-manual" title="Send entered values to Chitu (M6050)"><span aria-hidden="true">▶</span><small id="set-label">Set</small></button>
        </div>
        <div id="stop-feedback" class="err" role="status" aria-live="polite"></div>
        <div class="info"><button class="action" id="refresh-top">↻ Refresh</button></div><div class="info"><span><span id="lbl-box-state">Container detected:</span> <b id="box-state">—</b></span><span><span id="lbl-run-state">Device operation:</span> <b id="run-state">—</b></span></div>
      </div>
    </div>
    <div class="panel mr-panel"><h3 id="lbl-mr-heading">SNAPMAKER U1 · Print Job</h3>
      <div class="mr-grid">
        <div><span id="lbl-mr-state">Print state</span><b id="mr-print-state">—</b></div>
        <div><span id="lbl-mr-estimated">Estimate</span><b id="mr-estimated">—</b></div>
        <div><span id="lbl-mr-bridge-status">Planning status</span><b id="mr-bridge-status">—</b></div>
      </div>
      <div class="mr-file" id="mr-print-file">No file</div>
      <p class="subtle" id="lbl-mr-hint">With multiple active spools per chamber, the cooler material applies; with one toolhead, its material applies. For single-chamber jobs, the second chamber runs for 30 min at 35 °C.</p>
      <div class="mr-grid"><div><span id="lbl-plan0-wrap">Chamber 1 · K0 (<span id="plan0-ths">T2, T3</span>)</span><b id="plan0">—</b><label><span id="lbl-bonus0">Bonus (min)</span><input id="mr-bonus" type="number" min="0" max="60" value="15"></label></div><div><span id="lbl-plan1-wrap">Chamber 2 · K1 (<span id="plan1-ths">T0, T1</span>)</span><b id="plan1">—</b><label><span id="lbl-bonus1">Bonus (min)</span><input id="mr-bonus1" type="number" min="0" max="60" value="15"></label></div></div>
      <button class="action" id="mr-save" disabled>Save bonuses to ESP</button><div class="err" id="mr-feedback"></div><p id="mr-connection" class="subtle">—</p>
    </div>
    <details class="panel" open><summary id="lbl-uart-summary">UART Protocol &amp; Terminal (last 20 messages)</summary>
      <pre id="uart-log" style="white-space:pre-wrap;overflow-wrap:anywhere">—</pre>
      <div class="uart-cmd-bar">
        <input id="uart-cmd-input" type="text" placeholder="Send UART command to ESP32, e.g. M6050 P0 I65 T120 or M105" autocomplete="off" spellcheck="false">
        <button type="button" class="action" id="uart-cmd-send">Send</button>
        <button type="button" class="action" id="uart-log-download">Download Log (.txt)</button>
        <button type="button" class="action" id="uart-log-clear">Clear Log</button>
      </div>
      <div id="uart-cmd-feedback" class="err" role="status" aria-live="polite"></div>
    </details>
    </div>
    <section id="settings-page" class="panel" hidden>
      <h3 id="lbl-lang-heading">Language · Interface</h3>
      <p id="lbl-lang-desc">Switch UI language between English and German. English is the default on first use.</p>
      <div class="formgrid" style="margin-bottom:14px">
        <div class="formgroup"><label for="ui-lang-select" id="lbl-lang-select">UI Language</label><select id="ui-lang-select"><option value="en">English</option><option value="de">Deutsch</option></select></div>
      </div>

      <h3 id="lbl-settings-heading">Printer Connection &amp; Automation · Moonraker</h3>
      <p id="lbl-settings-desc">IP address of the printer or local hostname, not the address of the Chitu.</p>
      <form id="mr-settings-form">
        <div class="connection-fields">
          <div class="formgroup"><label for="mr-host" id="lbl-mr-host">Printer IP / Hostname</label><input id="mr-host" placeholder="10.10.10.xxx" maxlength="90" required autocomplete="off" spellcheck="false"></div>
          <div class="formgroup"><label for="mr-port" id="lbl-mr-port">Port</label><input id="mr-port" type="number" min="1" max="65535" step="1" value="7125" required></div>
        </div>
        <div class="formgrid" style="margin-bottom:14px">
          <div class="formgroup"><label for="mr-abort-timeout" id="lbl-abort-timeout">Abort Timeout (min, 0–240)</label><input id="mr-abort-timeout" type="number" min="0" max="240" step="1" value="30"></div>
          <div class="formgroup"><label for="mr-chamber-delay" id="lbl-chamber-delay">Chamber Delay (s, 1–60)</label><input id="mr-chamber-delay" type="number" min="1" max="60" step="1" value="3"></div>
          <div class="formgroup"><label for="mr-poll-rate" id="lbl-poll-rate">Poll Rate (s, 3–300)</label><input id="mr-poll-rate" type="number" min="3" max="300" step="1" value="15"></div>
        </div>
        <div class="formgrid" style="margin-bottom:14px">
          <div class="formgroup"><label><input id="mr-auto-enable" type="checkbox" checked style="width:auto;margin-right:8px"><span id="lbl-auto-enable">Moonraker automation enabled</span></label></div>
          <div class="formgroup"><label><input id="mr-persist-enable" type="checkbox" checked style="width:auto;margin-right:8px"><span id="lbl-persist-enable">Restore after Wi-Fi / ESP reboot</span></label></div>
        </div>

        <h3 id="lbl-th-heading">Toolhead Assignment · Chamber per Toolhead</h3>
        <p id="lbl-th-desc">Freely define which dryer chamber is assigned to which toolhead (1 = Chamber 1, 2 = Chamber 2, 0 = none).</p>
        <div class="toolhead-grid">
          <div class="formgroup"><label for="th-map-0">T0</label><select id="th-map-0"><option value="1">Chamber 1</option><option value="2">Chamber 2</option><option value="0">None</option></select></div>
          <div class="formgroup"><label for="th-map-1">T1</label><select id="th-map-1"><option value="1">Chamber 1</option><option value="2">Chamber 2</option><option value="0">None</option></select></div>
          <div class="formgroup"><label for="th-map-2">T2</label><select id="th-map-2"><option value="1">Chamber 1</option><option value="2">Chamber 2</option><option value="0">None</option></select></div>
          <div class="formgroup"><label for="th-map-3">T3</label><select id="th-map-3"><option value="1">Chamber 1</option><option value="2">Chamber 2</option><option value="0">None</option></select></div>
        </div>

        <div class="settings-actions"><button class="action" id="mr-config-save" type="submit" disabled>Save</button><button class="action" id="mr-test" type="button" disabled>Test connection</button></div>
      </form>
      <p class="subtle"><span id="lbl-saved-esp">Saved on ESP32:</span> <b id="mr-current-endpoint">—</b> · <span id="lbl-th-map">Toolhead Map:</span> <b id="th-map-summary">T0:K2 · T1:K2 · T2:K1 · T3:K1</b></p>
      <p class="subtle"><span id="lbl-mr-prefix">Moonraker:</span> <b id="mr-settings-status">—</b></p>
      <div id="mr-config-feedback" class="err" role="status" aria-live="polite"></div>
    </section>
    <div class="footer"><span id="stamp">No measurements yet</span><div><button id="refresh">Refresh display</button></div></div>
  </div>`;
  document.body.append(root);
  const $=id=>document.getElementById(id);
  let currentLang=loadInitialLang();
  const T=()=>I18N[currentLang]||I18N.en;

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
    const t=T();
    for(let ch=1;ch<=2;ch++){
      const ths=[];
      for(let i=0;i<4;i++)if(map[i]===ch)ths.push('T'+i);
      const thStr=ths.length?ths.join(', '):t.thNone;
      const el=$('plan'+(ch-1)+'-ths');
      if(el)el.textContent=thStr;
      const wrap=$('lbl-plan'+(ch-1)+'-wrap');
      if(wrap){
        wrap.innerHTML=(ch===1?t.mrChamber1Label:t.mrChamber2Label)(`<span id="plan${ch-1}-ths">${thStr}</span>`);
      }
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

  function applyStaticTranslations(){
    const t=T();
    document.documentElement.lang=currentLang;
    const langSel=$('ui-lang-select');
    if(langSel&&langSel.value!==currentLang)langSel.value=currentLang;

    $('page-status').textContent=t.pageStatus;
    $('page-settings').textContent=t.pageSettings;
    document.querySelectorAll('#chitu-app .tab .tab-label').forEach(el=>{el.textContent=t.tabChamber;});

    $('lbl-temp-now').textContent=t.tempNow;
    $('lbl-hum-now').textContent=t.humNow;
    $('card-target').title=t.targetTitle;
    $('lbl-target').textContent=t.targetLabel;
    $('card-timer').title=t.timerTitle;
    $('lbl-timer').textContent=t.timerLabel;

    $('btn-toggle-play').title=t.playTitle;
    $('btn-stop-zone').title=t.stopTitle;
    $('stop-label').textContent=t.stopLabel;
    $('btn-set-manual').title=t.setTitle;
    $('set-label').textContent=t.setLabel;

    $('refresh-top').textContent=t.refreshTop;
    $('lbl-box-state').textContent=t.boxDetected;
    $('lbl-run-state').textContent=t.deviceOp;

    $('lbl-mr-heading').textContent=t.mrHeading;
    $('lbl-mr-state').textContent=t.mrState;
    $('lbl-mr-estimated').textContent=t.mrEstimate;
    $('lbl-mr-bridge-status').textContent=t.mrPlanStatus;
    if($('mr-print-file').textContent==='Keine Datei'||$('mr-print-file').textContent==='No file'){
      $('mr-print-file').textContent=t.mrNoFile;
    }
    $('lbl-mr-hint').textContent=t.mrHint;
    $('lbl-bonus0').textContent=t.mrBonusLabel;
    $('lbl-bonus1').textContent=t.mrBonusLabel;
    $('mr-save').textContent=t.mrSaveBonus;
    updateChamberToolheadLabels(savedToolheadMap);

    $('lbl-uart-summary').textContent=t.uartSummary;
    $('uart-cmd-input').placeholder=t.uartPlaceholder;
    $('uart-cmd-send').textContent=t.uartSend;
    $('uart-log-download').textContent=t.uartDownload;
    $('uart-log-clear').textContent=t.uartClear;

    $('lbl-lang-heading').textContent=t.langSectionHeading;
    $('lbl-lang-desc').textContent=t.langSectionDesc;
    $('lbl-lang-select').textContent=t.langSelectLabel;

    $('lbl-settings-heading').textContent=t.settingsHeading;
    $('lbl-settings-desc').textContent=t.settingsDesc;
    $('lbl-mr-host').textContent=t.hostLabel;
    $('mr-host').placeholder=t.hostPlaceholder;
    $('lbl-mr-port').textContent=t.portLabel;
    $('lbl-abort-timeout').textContent=t.abortTimeoutLabel;
    $('lbl-chamber-delay').textContent=t.chamberDelayLabel;
    $('lbl-poll-rate').textContent=t.pollRateLabel;
    $('lbl-auto-enable').textContent=t.autoEnableLabel;
    $('lbl-persist-enable').textContent=t.persistEnableLabel;

    $('lbl-th-heading').textContent=t.thHeading;
    $('lbl-th-desc').textContent=t.thDesc;
    for(let i=0;i<4;i++){
      const sel=$('th-map-'+i);
      if(sel){
        const opts=sel.options;
        if(opts[0])opts[0].textContent=t.thOption1;
        if(opts[1])opts[1].textContent=t.thOption2;
        if(opts[2])opts[2].textContent=t.thOption0;
      }
    }

    $('mr-config-save').textContent=t.saveBtn;
    $('mr-test').textContent=t.testBtn;
    $('lbl-saved-esp').textContent=t.savedEspLabel;
    $('lbl-th-map').textContent=t.thMapLabel;
    $('lbl-mr-prefix').textContent=t.mrLabel;
    $('refresh').textContent=t.refreshDisplay;
  }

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
    const t=T();
    const ui=chamberUi[z];
    const btn=$('btn-toggle-play'),icon=$('toggle-icon'),lbl=$('toggle-label');
    btn.classList.remove('btn-green','btn-yellow');
    if(ui.paused){
      btn.classList.add('btn-yellow');
      icon.textContent='⏸';
      lbl.textContent=t.pauseLabel;
      return;
    }
    icon.textContent='▶';
    lbl.textContent=t.playLabel;
  }

  function renderEditableFields(z){
    const t=T();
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
      const suffix=ui.draftTemp!==null&&Number.isFinite(zd.target)&&ui.draftTemp!==Math.round(zd.target)?t.newSuffix(ui.draftTemp):'';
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
      const draftNote=ui.draftMins!==null&&Number.isFinite(zd.mins)&&ui.draftMins!==Math.round(zd.mins)?t.draftNote(ui.draftMins):'';
      timerBox.innerHTML=`<b id="timer-value">${hmsFromMins(shownMins)}</b><span class="reading-ist" id="timer-ist">${t.actualPrefix}: ${istVal}${draftNote}</span>`;
    }
  }

  function render(){
    const t=T();
    applyStaticTranslations();
    const z=zoneData[activeZone];
    $('zone-title').textContent=t.zoneCaption(activeZone+1);
    $('temp-now').innerHTML=`${nice(z.temp)}<span class="unit">°C</span>`;
    $('hum-now').innerHTML=`${nice(z.hum)}<span class="unit">%</span>`;
    $('box-state').textContent=z.box===undefined?'—':(z.box?t.yes:t.no);
    $('run-state').textContent=z.running===undefined?'—':(z.running?t.active:t.inactive);
    $('running-pill').textContent=z.running===undefined?t.unknown:(z.running?t.dryingActive:t.inactive);
    $('running-pill').classList.toggle('active',Boolean(z.running));
    renderEditableFields(activeZone);
    renderPlayPauseButton(activeZone);
    [...document.querySelectorAll('#chitu-app .tab')].forEach(tabEl=>tabEl.classList.toggle('selected',Number(tabEl.dataset.zone)===activeZone));

    const age=Date.now()-lastSuccess;
    const online=connected&&lastSuccess&&age<40000;
    $('conn-dot').classList.toggle('good',Boolean(online));
    $('conn-text').textContent=online?t.uartCurrent:t.noCurrentData;
    $('stamp').textContent=lastSuccess?t.lastPoll(new Date(lastSuccess).toLocaleTimeString(t.locale)):t.noMeasurementsYet;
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
    if(awaitingBonus===savedBonus){awaitingBonus=null;$('mr-feedback').textContent=T().bonusConfirmed;}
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
    $('mr-current-endpoint').textContent=savedEndpoint.startsWith(':')?'—':savedEndpoint;
    if(!configDirty||awaitingEndpoint===savedEndpoint){
      const split=savedEndpoint.lastIndexOf(':');
      $('mr-host').value=split<0?'':savedEndpoint.slice(0,split);
      $('mr-port').value=split<0?'7125':savedEndpoint.slice(split+1);
      configDirty=false;
    }
    if(awaitingEndpoint===savedEndpoint){
      awaitingEndpoint=null;
      $('mr-config-feedback').textContent=T().configConfirmed;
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
  document.querySelectorAll('#chitu-app .tab').forEach(tabEl=>tabEl.addEventListener('click',()=>{editingField=null;activeZone=Number(tabEl.dataset.zone);render();}));

  $('ui-lang-select').addEventListener('change',e=>{
    const next=e.target.value;
    if(next==='en'||next==='de'){
      currentLang=next;
      saveLang(next);
      render();
    }
  });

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
    const t=T();
    const z=activeZone;
    const zNum=z+1;
    const ui=chamberUi[z];
    const temp=Math.max(35,Math.min(70,Math.round(Number(tempVal))));
    const mins=Math.max(1,Math.min(5999,Math.round(Number(minsVal))));
    if(!Number.isFinite(temp)||!Number.isFinite(mins)){$('stop-feedback').textContent=t.invalidValues;return;}
    ui.draftTemp=temp;
    ui.draftMins=mins;
    ui.istSecs=mins*60;
    ui.wasActive=true;
    zoneData[z].target=temp;
    zoneData[z].mins=mins;
    zoneData[z].running=true;
    render();
    await settingsPost(url('number',`Manuell Temperatur Kammer ${zNum}`)+'/set?value='+encodeURIComponent(temp));
    await settingsPost(url('number',`Manuell Laufzeit Kammer ${zNum}`)+'/set?value='+encodeURIComponent(mins));
    await postAction(url('button',`Start Manuell Kammer ${zNum}`)+'/press',t.sentOk(zNum,temp,mins),t.sendErr);
    await refreshChamberStateFromChitu();
  }

  $('btn-toggle-play').addEventListener('click',async()=>{
    const t=T();
    const z=activeZone;
    const zNum=z+1;
    const zd=zoneData[z];
    const ui=chamberUi[z];
    if(!ui.paused){
      const temp=ui.draftTemp!==null?ui.draftTemp:(Number.isFinite(zd.target)?Math.round(zd.target):45);
      const mins=ui.draftMins!==null?ui.draftMins:(Number.isFinite(zd.mins)?Math.round(zd.mins):60);
      ui.paused=true;
      ui.wasActive=true;
      render();
      await sendManualValues(temp,mins);
      ui.paused=true;
      render();
      return;
    }
    ui.paused=false;
    zoneData[z].running=false;
    render();
    await postAction(url('button',`Stopp Kammer ${zNum}`)+'/press',t.pausedOk(zNum),t.pauseErr(zNum));
    await refreshChamberStateFromChitu();
  });

  $('btn-stop-zone').addEventListener('click',async()=>{
    const t=T();
    const z=activeZone;
    const zNum=z+1;
    const ui=chamberUi[z];
    ui.paused=false;
    ui.wasActive=false;
    ui.istSecs=0;
    zoneData[z].running=false;
    render();
    await postAction(url('button',`Stopp Kammer ${zNum}`)+'/press',t.stoppedOk(zNum),t.stopErr(zNum));
    await refreshChamberStateFromChitu();
  });

  $('btn-set-manual').addEventListener('click',()=>{
    const z=activeZone;
    const zd=zoneData[z];
    const ui=chamberUi[z];
    const temp=ui.draftTemp!==null?ui.draftTemp:(Number.isFinite(zd.target)&&zd.target>=35?Math.round(zd.target):45);
    const mins=ui.draftMins!==null?ui.draftMins:(Number.isFinite(zd.mins)&&zd.mins>=1?Math.round(zd.mins):60);
    sendManualValues(temp,mins);
  });

  async function sendFreeUartCommand(){
    const t=T();
    const inp=$('uart-cmd-input');
    const cmd=(inp.value||'').trim();
    if(!cmd){$('uart-cmd-feedback').textContent=t.enterCmd;return;}
    try{
      $('uart-cmd-feedback').textContent=t.sendingEsp;
      await settingsPost(url('text','UART Befehl')+'/set?value='+encodeURIComponent(cmd));
      await settingsPost(url('button','UART Befehl senden')+'/press');
      inp.value='';
      $('uart-cmd-feedback').textContent=t.sentCmd(cmd);
      await refreshChamberStateFromChitu();
    }catch(e){
      $('uart-cmd-feedback').textContent=t.sendCmdErr(e.message);
    }
  }
  $('uart-cmd-send').addEventListener('click',sendFreeUartCommand);
  $('uart-cmd-input').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();sendFreeUartCommand();}});

  async function downloadFullUartLog(){
    const t=T();
    const btn=$('uart-log-download');
    btn.disabled=true;
    try{
      $('uart-cmd-feedback').textContent=t.uartDownloading(1,'?');
      await settingsPost(url('number','UART Log Seite')+'/set?value=0');
      await settingsPost(url('button','UART Log Chunk laden')+'/press');
      const infoRes=await fetch(url('text_sensor','UART Log Info'));
      const infoJson=await infoRes.json();
      const parts=String(infoJson.value||'0:1').split(':');
      const totalBytes=parseInt(parts[0],10)||0;
      const totalPages=Math.max(1,parseInt(parts[1],10)||1);
      let fullText='';
      for(let p=0;p<totalPages;p++){
        $('uart-cmd-feedback').textContent=t.uartDownloading(p+1,totalPages);
        if(p>0){
          await settingsPost(url('number','UART Log Seite')+'/set?value='+p);
          await settingsPost(url('button','UART Log Chunk laden')+'/press');
        }
        const chunkRes=await fetch(url('text_sensor','UART Log Chunk'));
        const chunkJson=await chunkRes.json();
        fullText+=(chunkJson.value||'');
      }
      const now=new Date();
      const pad=n=>String(n).padStart(2,'0');
      const fname=`chitu_uart_log_${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}.txt`;
      const blob=new Blob([fullText],{type:'text/plain;charset=utf-8'});
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);
      a.download=fname;
      document.body.appendChild(a);
      a.click();
      setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1000);
      $('uart-cmd-feedback').textContent=t.uartDownloaded(fullText.length||totalBytes);
    }catch(e){
      $('uart-cmd-feedback').textContent=t.sendCmdErr(e.message);
    }finally{
      btn.disabled=false;
    }
  }
  $('uart-log-download').addEventListener('click',downloadFullUartLog);
  $('uart-log-clear').addEventListener('click',async()=>{
    const t=T();
    try{
      await settingsPost(url('button','UART Log leeren')+'/press');
      $('uart-cmd-feedback').textContent=t.uartCleared;
    }catch(e){
      $('uart-cmd-feedback').textContent=t.sendCmdErr(e.message);
    }
  });

  $('refresh').addEventListener('click',()=>{advanceIstTimeOnPoll();connect();$('stamp').textContent=T().streamReconnecting;});
  $('refresh-top').addEventListener('click',()=> $('refresh').click());
  $('mr-save').addEventListener('click',async()=>{
    const t=T();
    if(bonusBusy||!connected)return;
    try{
      const values=['mr-bonus','mr-bonus1'].map(field=>{const raw=$(field).value;const v=Number(raw);if(!/^\d+$/.test(raw)||!Number.isInteger(v)||v<0||v>60)throw Error(t.bonusRangeErr);return v;});
      const value=values.join(':');
      if(value===savedBonus){bonusDirty=false;$('mr-feedback').textContent=t.bonusUnchanged;return;}
      bonusBusy=true;awaitingBonus=value;bonusButtons();
      await settingsPost(url('text','Moonraker Zeitzuschlaege')+'/set?value='+encodeURIComponent(value));
      if(awaitingBonus!==null)$('mr-feedback').textContent=t.waitingSse;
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
    const t=T();
    const host=$('mr-host').value.trim(),port=Number($('mr-port').value);
    const oct=host.split('.');
    const ipv4=oct.length===4&&oct.every(x=>/^\d{1,3}$/.test(x)&&Number(x)<=255)&&
      (Number(oct[0])===10||(Number(oct[0])===172&&Number(oct[1])>=16&&Number(oct[1])<=31)||(Number(oct[0])===192&&Number(oct[1])===168));
    const local=/^[a-zA-Z0-9][a-zA-Z0-9.-]*\.local$/.test(host);
    if(!ipv4&&!local)throw Error(t.hostPortErr);
    if(!Number.isInteger(port)||port<1||port>65535)throw Error(t.portRangeErr);
    return host+':'+port;
  }
  async function settingsPost(path){
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),5000);
    try{const response=await fetch(path,{method:'POST',signal:controller.signal,cache:'no-store'});if(!response.ok)throw Error('HTTP '+response.status);}
    finally{clearTimeout(timeout);}
  }
  $('mr-settings-form').addEventListener('submit',async e=>{
    e.preventDefault();if(configBusy)return;
    const t=T();
    try{
      const endpoint=endpointInput();
      const abortTo=Number($('mr-abort-timeout').value);
      const chamberDelay=Number($('mr-chamber-delay').value);
      const pollRate=Number($('mr-poll-rate').value);
      if(!Number.isInteger(abortTo)||abortTo<0||abortTo>240)throw Error(t.abortRangeErr);
      if(!Number.isInteger(chamberDelay)||chamberDelay<1||chamberDelay>60)throw Error(t.delayRangeErr);
      if(!Number.isInteger(pollRate)||pollRate<3||pollRate>300)throw Error(t.pollRangeErr);
      const flags=($('mr-auto-enable').checked?'1':'0')+':'+($('mr-persist-enable').checked?'1':'0');
      const thMap=[0,1,2,3].map(i=>Number($('th-map-'+i).value));
      const thMapStr=thMap.join(':');

      configBusy=true;awaitingEndpoint=endpoint;configButtons();
      $('mr-config-feedback').textContent=t.savingSettings;
      await settingsPost(url('text','Moonraker Adresse')+'/set?value='+encodeURIComponent(endpoint));
      await settingsPost(url('number','Abbruch Timeout')+'/set?value='+encodeURIComponent(abortTo));
      await settingsPost(url('number','Kammer Verzoegerung Sekunden')+'/set?value='+encodeURIComponent(chamberDelay));
      await settingsPost(url('number','Pollrate Sekunden')+'/set?value='+encodeURIComponent(pollRate));
      await settingsPost(url('text','Moonraker Optionen')+'/set?value='+encodeURIComponent(flags));
      try{await settingsPost(url('text','Toolhead Kammern')+'/set?value='+encodeURIComponent(thMapStr));}catch(_){}
      applyToolheadMap(thMapStr);
      configDirty=false;
      $('mr-config-feedback').textContent=t.settingsSaved;
    }catch(e){awaitingEndpoint=null;$('mr-config-feedback').textContent=e.message;}
    finally{configBusy=false;configButtons();}
  });
  $('mr-test').addEventListener('click',async()=>{
    if(configBusy||configDirty)return;
    const t=T();
    configBusy=true;configButtons();
    try{await settingsPost(url('button','Moonraker Verbindung testen')+'/press');$('mr-config-feedback').textContent=t.testRequested;}
    catch(e){$('mr-config-feedback').textContent=e.message;}
    finally{configBusy=false;configButtons();}
  });
  connect();render();
  setInterval(()=>{advanceIstTimeOnPoll();render();},5000);
}
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", initChitu, {once:true}); else initChitu();
