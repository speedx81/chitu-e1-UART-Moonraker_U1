# Vorwort

Nach der Anschaffung des Snapmaker U1 war es für mich nur konsequent, diesen mit dem Chitu-E1 Filament-Trockner zu kombinieren. Eine Ansteuerung via WLAN – insbesondere automatisiert über ein Startskript – erschien mir als naheliegende Lösung.

Bei meiner Recherche stieß ich auf das Projekt chitu-e1-dryer-uart-wifi-mod. Leider scheiterte bei mir die direkte Umsetzung: Durch Verwirrungen rund um die verschiedenen Versionsstände (sweidingers Firmware basiert offenbar auf der Version 1.1.8, bezeichnet sich selbst als 1.2.0 und wird in der README als 1.3.0 geführt) ging ich fälschlicherweise davon aus, auf der offiziellen Version 1.2.0 aufsetzen zu müssen. Nach dem ersten Fehlversuch flashte ich die neueste offizielle Firmware und befürchtete zunächst, meinen Chitu-E1 dauerhaft unbrauchbar gemacht zu haben.

Entwicklung der eigenen Mod-Firmware

Mithilfe von KI („Vibe Coding“) und Ghidra habe ich die originale Firmware disassembliert, die Hardware-Struktur des Chitu-E1 analysiert und eine eigene Mod-Firmware entwickelt:

- Basis: Offizielle Firmware-Version 1.2.0.

- Erweiterung: Implementierung eigener UART-Befehle zur externen Steuerung, während die ursprüngliche Grundfunktionalität des Trockners vollständig unangetastet bleibt.

- Simulation & Praxistest: Mit der Simulationssoftware Renode wurde ein virtuelles Abbild des Chitu-E1 erstellt, um die Firmware vorab ausgiebig zu testen. Anschließend folgten umfangreiche Tests im realen Druckbetrieb inklusive Fehlerbereinigung und erneuter Validierung.

## ⚠️ Wichtiger Sicherheitshinweis & Haftungsausschluss

Dieses Repository dient ausschließlich der Dokumentation meines eigenen Vorgehens. Nachahmer werden ausdrücklich vor den Risiken gewarnt – die Umsetzung erfolgt vollständig auf eigene Gefahr!

- Lebensgefahr 230 V: Im Inneren des Geräts liegen netzspannungsführende Komponenten mit 230 V frei. Arbeiten an diesen Bauteilen sind lebensgefährlich und dürfen in Deutschland ausschließlich durch ausgebildete Elektrofachkräfte durchgeführt werden.

- Sach- und Personenschäden: Es besteht ein reales Restrisiko. Da das Projekt erst vor Kurzem abgeschlossen wurde, lassen sich unentdeckte Softwarefehler oder kritische Wechselwirkungen im Dauerbetrieb nicht ausschließen. Direkte oder indirekte Schäden an Gerät, Wohnung / Haus sowie indirekte Gefahr für Leib und Leben sind möglich.

- Garantieverlust: Durch das Öffnen des Gehäuses und das Flashen modifizierter Firmware erlöschen jegliche gesetzliche Gewährleistungs- und Garantieansprüche.

**Mein persönliches Sicherheits-Setup:**
Alle Hardware-Experimente und Testläufe finden bei mir räumlich getrennt vom Wohn- und Lebensbereich statt. Zudem betreibe ich den Aufbau in einer speziellen Brandschutzeinhausung, die mit einem automatischen Feuerlöschsystem (vergleichbar mit der BlazeCut T-Series) abgesichert ist.

## Voraussetzungen & Flashen

Ausgangsbasis: Originaler Chitu-E1 mit **OEM-Firmware 1.2.0.**

*Wer zunächst nach Herstelleranleitung auf Version 1.2.0 aktualisieren muss, sollte die Dateien chitu_initial_file_autorun und cbd_font_MULANG_LCD.bin unbedingt mitkopieren und nicht vergessen. Wer die Mod-Firmware geflasht hat, kann den Chitu-E1 jederzeit per USB wieder mit der originalen Firmware überschreiben. Die offizielle Hersteller-Firmware scheint eine* **Downgrade-Sperre** *zu besitzen. Ein Zurückflashen von Version 1.2.0 auf 1.1.8 – um beispielsweise sweidingers Firmware zu nutzen – funktionierte in meinen Versuchen nicht.*

**Hardware**

- ESP32-S3 Super-mini *(sicherlich gehen auch andere, dazu müsst ihr ggf. ESPhome selber compilieren)*
- Raspberry Pi 3b als Programmiergerät *(ST-Link u. andere Pi sollten auch gehen)*
- optional FTDI-Adapter als UART Terminal *(Wichtig prüfen ob euer Adapter mit 3,3V Pegel arbeitet, 5V könnte den ESP32 zerstören)* 

## Befehlsübersicht der UART Erweiterung am STM32 (chitu-e1 Mainboard)
|Befehl | Vollständige Syntax | Funktion |
| --- | --- | --- |
|M6050 | M6050   P[k] I[temp] T[min] | Startbefehl |
|M6051 | M6051   P0 oder M6051 P1 |	Einzelne Kammer stoppen |
|M6051 |	M6051 |	Beide Kammern stoppen |
|M6052 |	M6052 |	Betriebsstatus abfragen |
|M6053 |	M6053 |	Interne Statusvariablen abfragen |
|M6054 |	M6054   P[k] I[temp] T[min]  |	Parameterprüfung ohne Änderung |
|M6055 |	M6055   P[k] I[temp] T[min]  |	Einstellungs- und Displayvorschau ohne Start |
|M6056 |	M6056 |	Temperatureinstellungen, Timer und GUI-Status abfragen |
|M6057 |	M6057 |	Eingestellte Timerwerte abfragen |
|M6058 |	M6058 |	IST-Wert: Timer-Rohwerte und Betriebsstatus abfragen |

**Parameter	Bedeutung**  
&nbsp;&nbsp;&nbsp;&nbsp;P	Kammernummer  
&nbsp;&nbsp;&nbsp;&nbsp;I	Solltemperatur in °C  
&nbsp;&nbsp;&nbsp;&nbsp;T	Zeit in Minuten (bis 5999min einstellbar)  
&nbsp;&nbsp;&nbsp;&nbsp;H	Stunden  
&nbsp;&nbsp;&nbsp;&nbsp;M	Minuten  
&nbsp;&nbsp;&nbsp;&nbsp;S	Betriebsstatus (0/1)  
&nbsp;&nbsp;&nbsp;&nbsp;TOTAL	Eingestellte Gesamtdauer in Minuten  
&nbsp;&nbsp;&nbsp;&nbsp;RAW	Interner Timerwert in Sekunden  
&nbsp;&nbsp;&nbsp;&nbsp;%d	Platzhalter für einen Ganzzahlwert 

##  [Beispielausgaben UART](UART-Sample-IO.md)
