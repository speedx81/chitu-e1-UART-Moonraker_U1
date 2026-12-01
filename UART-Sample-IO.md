# Beispielausgaben UART

M6050 – Startbefehl  
`> M6050 P0 I55 T312`  
`ok`  
`> M6050 P1 I65 T5999`  
`ok`  

M6051 – Stoppbefehl  
`> M6051 P0`  
`ok`  
`> M6051 P1`  
`ok`  
`> M6051`  
`ok`  

M6052 – Betriebsstatus  
`> M6052`  
`ok B0:0 B1:1 S0:0 S1:1`  

M6053 – Interne Statusvariablen  
`> M6053`  
`ok V0:0 A0:0 V1:1 A1:1`  

M6054 – Parameterprüfung
`> M6054 P0 I55 T312`  
`ok P:0 I:55 T:312`  

M6055 – Displayvorschau  
`> M6055 P0 I55 T312`  
`ok M6055 preview P:0 I:55 T:312`  

M6056 – Einstellungen und GUI-Status  
`> M6056`  
`ok I0:55 H0:5 M0:12 I1:65 H1:99 M1:59 GUI:0 S0:0 S1:1`  

M6057 – Eingestellte Timerwerte  
`> M6057`  
`ok TOTAL0:312 TOTAL1:5999 H0:5 M0:12 H1:99 M1:59`  

M6058 – Timer-Rohwerte  
`> M6058`  
`ok RAW0:18720 RAW1:359940 S0:0 S1:1`  

M105 – Temperatur und Luftfeuchtigkeit (OEM-Befehl)  
`> M105`  
`ok T0:20 H0:52 T1:20 H1:52`  
(T0 / T1: Isttemperatur in °C H0 / H1: Relative Luftfeuchtigkeit in %)
