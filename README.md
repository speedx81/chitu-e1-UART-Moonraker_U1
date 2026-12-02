# Vorwort

Nach der Anschaffung des Snapmaker U1 war es für mich nur konsequent, diesen mit dem Chitu-E1 Filament-Trockner zu kombinieren. Eine Ansteuerung via WLAN – insbesondere automatisiert über ein Startskript – erschien mir als naheliegende Lösung.

Bei meiner Recherche stieß ich auf das Projekt chitu-e1-dryer-uart-wifi-mod. Leider scheiterte bei mir die direkte Umsetzung: Durch Verwirrungen rund um die verschiedenen Versionsstände (sweidingers Firmware basiert offenbar auf der Version 1.1.8, bezeichnet sich selbst als 1.2.0 und wird in der README als 1.3.0 geführt) ging ich fälschlicherweise davon aus, auf der offiziellen Version 1.2.0 aufsetzen zu müssen. Nach dem ersten Fehlversuch flashte ich die neueste offizielle Firmware und befürchtete zunächst, meinen Chitu-E1 dauerhaft unbrauchbar gemacht zu haben.

Entwicklung der eigenen Mod-Firmware

Mithilfe von KI („Vibe Coding“) und Ghidra habe ich die originale Firmware disassembliert, die Hardware-Struktur des Chitu-E1 analysiert und eine eigene Mod-Firmware entwickelt:

- Basis: Offizielle Firmware-Version 1.2.0.

- Erweiterung: Implementierung eigener UART-Befehle zur externen Steuerung, während die ursprüngliche Grundfunktionalität des Trockners vollständig unangetastet bleibt.

- Simulation & Praxistest: Mit der Simulationssoftware Renode wurde ein virtuelles Abbild des Chitu-E1 erstellt, um die Firmware vorab ausgiebig zu testen. Anschließend folgten umfangreiche Tests im realen Druckbetrieb inklusive Fehlerbereinigung und erneuter Validierung.

Ich nutze selber Win 11 auf meinem Hauptrechner, die verwendeten Apps, Programme, Software sollte Betriebssystem übergreifend erhältlich sein.  

## ⚠️ Wichtiger Sicherheitshinweis & Haftungsausschluss

Dieses Repository dient ausschließlich der Dokumentation meines eigenen Vorgehens. Nachahmer werden ausdrücklich vor den Risiken gewarnt – die Umsetzung erfolgt vollständig auf eigene Gefahr! Hilfestellung von meiner Seite habe ich nicht geplant zu leisten.

- Lebensgefahr 230 V: Im Inneren des Geräts liegen netzspannungsführende Komponenten mit 230 V frei. Arbeiten an diesen Bauteilen sind lebensgefährlich und dürfen in Deutschland ausschließlich durch ausgebildete Elektrofachkräfte durchgeführt werden.

- Sach- und Personenschäden: Es besteht ein reales Restrisiko. Da das Projekt erst vor Kurzem abgeschlossen wurde, lassen sich unentdeckte Softwarefehler oder kritische Wechselwirkungen im Dauerbetrieb nicht ausschließen. Direkte oder indirekte Schäden an Gerät, Wohnung / Haus sowie indirekte Gefahr für Leib und Leben können zum derzeitigen Zeitpunkt, trotz aller sorgfallt nicht völlig ausgeschlossen werden.

- Garantieverlust: Durch das Öffnen des Gehäuses und das Flashen modifizierter Firmware erlöschen jegliche gesetzliche Gewährleistungs- und Garantieansprüche.

**Mein persönliches Sicherheits-Setup:**
Alle Hardware-Experimente und Testläufe finden bei mir räumlich getrennt vom Wohn- und Lebensbereich statt. Zudem betreibe ich den Aufbau in einer speziellen Brandschutzeinhausung, die mit einem automatischen Feuerlöschsystem (vergleichbar mit der BlazeCut T-Series) abgesichert ist.

**Marken- und Herkunftshinweis:**  
Sämtliche erwähnten Marken-, Firmen- und Produktnamen (insbesondere Chitu Systems und FilaPartner E1) sind Marken oder eingetragene Marken der jeweiligen Inhaber. Ihre Verwendung in diesem Repository erfolgt rein beschreibend zur Identifikation des Zielgeräts. Es besteht weder eine offizielle Partnerschaft, Unterstützung, Freigabe noch eine sonstige Verbindung zwischen dem Autor dieses Projekts und dem jeweiligen Hersteller. Eventuell gezeigte Logos oder Abbildungen dienen ausschließlich der Veranschaulichung des beschriebenen Umbaus und begründen keine Markenrechte an diesem Projekt.
## Voraussetzungen & Flash-Hinweis

Ausgangsbasis: Originaler Chitu-E1 mit **OEM-Firmware 1.2.0.**

*Wenn zunächst nach Herstelleranleitung auf Version 1.2.0 aktualisiert werden muss, dann sollten die Dateien chitu_initial_file_autorun und cbd_font_MULANG_LCD.bin unbedingt mitkopiert und nicht vergessen werden. Die Mod-Firmware konnte ich bislang jederzeit per USB wieder mit der originalen Hersteller Firmware überschreiben. Die offizielle Hersteller-Firmware scheint eine* **Downgrade-Sperre** *zu besitzen. Ein Zurückflashen von Version 1.2.0 auf 1.1.8 – um beispielsweise sweidingers Firmware zu nutzen – funktionierte in meinen Versuchen nicht.*

**Hardware**

- ESP32-S3 Super-mini *(sicherlich gehen auch andere, dazu muss ggf. ESPhome passend compiliert werden)*
- Raspberry Pi 3b als Programmiergerät *(ST-Link u. andere Pi sollten auch gehen)*
- optional FTDI-Adapter als UART Terminal *(Wichtig prüfen der Adapter mit 3,3V Pegel arbeitet, 5V könnte den STM32 zerstören)* 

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

## Vorbereitung Software
Auf dem Raspberry Pi3 habe ich ein [Debian Release](Raspberry.md) installiert u. OpenOCD wird als SWD-Programmer genutzt. Die grundlegende Installation eines OS u. SSH Kenntnisse sind Vorraussetzung.  
  
`sudo apt update && sudo apt install openocd`  
  
Damit der Programmer auch die richtigen GPIO's nutzt muss die nachfolgende Datei ggf. angepasst werden: 
  
sudo nano /usr/share/openocd/scripts/interface/raspberrypi-gpio-connector.cfg    
  
```
# SPDX-License-Identifier: GPL-2.0-or-later

#
# Config for Raspberry Pi GPIO header
#
# This is best used with a fast enough buffer but also
# is suitable for direct connection if the target voltage
# matches RPi's 3.3V and the cable is short enough.
#
# Do not forget the GND connection, e.g. pin 20 of the GPIO header.
#

if { [info exists GPIO_CHIP] } {
    set _GPIO_CHIP $GPIO_CHIP
} else {
    set _GPIO_CHIP 0
}

# GPIO 25 (pin 22) previously used for TMS/SWDIO is pulled-down by default.
# The JTAG/SWD specification requires pull-up at the target board
# for either signal. Connecting the signal pulled-up on the target
# to the pull-down on the adapter is not a good idea.
# GPIO 8 is pulled-up by default.
echo "Warn : TMS/SWDIO moved to GPIO 8 (pin 24). Check the wiring please!"

# Each of the JTAG lines need a gpio number set: tck tms tdi tdo
# Header pin numbers: 23 24 19 21
adapter gpio tck -chip $_GPIO_CHIP 11
adapter gpio tms -chip $_GPIO_CHIP 8
adapter gpio tdi -chip $_GPIO_CHIP 10
adapter gpio tdo -chip $_GPIO_CHIP 9

# Each of the SWD lines need a gpio number set: swclk swdio
# Header pin numbers: 23 24
adapter gpio swclk -chip $_GPIO_CHIP 11
adapter gpio swdio -chip $_GPIO_CHIP 8

# If you define trst or srst, use appropriate reset_config
# Header pin numbers: TRST - 26, SRST - 18

# adapter gpio trst -chip $_GPIO_CHIP 7
# reset_config trst_only

# adapter gpio srst -chip $_GPIO_CHIP 24
# reset_config srst_only srst_push_pull

# or if you have both connected,
# reset_config trst_and_srst srst_push_pull
```  
Die Target Datei sollte passen, aber prüfen schadet nicht:  
  
sudo nano /usr/share/openocd/scripts/target/stm32f4x.cfg  
  
```
# SPDX-License-Identifier: GPL-2.0-or-later

# script for stm32f4x family

#
# stm32f4 devices support both JTAG and SWD transports.
#
source [find target/swj-dp.tcl]
source [find mem_helper.tcl]

if { [info exists CHIPNAME] } {
   set _CHIPNAME $CHIPNAME
} else {
   set _CHIPNAME stm32f4x
}

set _ENDIAN little

# Work-area is a space in RAM used for flash programming
# By default use 32kB (Available RAM in smallest device STM32F410)
if { [info exists WORKAREASIZE] } {
   set _WORKAREASIZE $WORKAREASIZE
} else {
   set _WORKAREASIZE 0x8000
}

#jtag scan chain
if { [info exists CPUTAPID] } {
   set _CPUTAPID $CPUTAPID
} else {
   if { [using_jtag] } {
      # See STM Document RM0090
      # Section 38.6.3 - corresponds to Cortex-M4 r0p1
      set _CPUTAPID 0x4ba00477
   } {
      set _CPUTAPID 0x2ba01477
   }
}

swj_newdap $_CHIPNAME cpu -irlen 4 -ircapture 0x1 -irmask 0xf -expected-id $_CPUTAPID
dap create $_CHIPNAME.dap -chain-position $_CHIPNAME.cpu

if {[using_jtag]} {
   jtag newtap $_CHIPNAME bs -irlen 5
}

set _TARGETNAME $_CHIPNAME.cpu
target create $_TARGETNAME cortex_m -endian $_ENDIAN -dap $_CHIPNAME.dap

$_TARGETNAME configure -work-area-phys 0x20000000 -work-area-size $_WORKAREASIZE -work-area-backup 0

set _FLASHNAME $_CHIPNAME.flash
flash bank $_FLASHNAME stm32f2x 0 0 0 0 $_TARGETNAME

flash bank $_CHIPNAME.otp stm32f2x 0x1fff7800 0 0 0 $_TARGETNAME

if { [info exists QUADSPI] && $QUADSPI } {
   set a [llength [flash list]]
   set _QSPINAME $_CHIPNAME.qspi
   flash bank $_QSPINAME stmqspi 0x90000000 0 0 0 $_TARGETNAME 0xA0001000
}

# JTAG speed should be <= F_CPU/6. F_CPU after reset is 16MHz, so use F_JTAG = 2MHz
#
# Since we may be running of an RC oscilator, we crank down the speed a
# bit more to be on the safe side. Perhaps superstition, but if are
# running off a crystal, we can run closer to the limit. Note
# that there can be a pretty wide band where things are more or less stable.
adapter speed 2000

adapter srst delay 100
if {[using_jtag]} {
 jtag_ntrst_delay 100
}

reset_config srst_nogate

if {![using_hla]} {
   # if srst is not fitted use SYSRESETREQ to
   # perform a soft reset
   cortex_m reset_config sysresetreq
}

$_TARGETNAME configure -event examine-end {
	# Enable debug during low power modes (uses more power)
	# DBGMCU_CR |= DBG_STANDBY | DBG_STOP | DBG_SLEEP
	mmw 0xE0042004 0x00000007 0

	# Stop watchdog counters during halt
	# DBGMCU_APB1_FZ |= DBG_IWDG_STOP | DBG_WWDG_STOP
	mmw 0xE0042008 0x00001800 0
}

tpiu create $_CHIPNAME.tpiu -dap $_CHIPNAME.dap -ap-num 0 -baseaddr 0xE0040000

lappend _telnet_autocomplete_skip _proc_pre_enable_$_CHIPNAME.tpiu
proc _proc_pre_enable_$_CHIPNAME.tpiu {_chipname} {
	targets $_chipname.cpu

	if { [$_chipname.tpiu cget -protocol] eq "sync" } {
		# Enable the GPIOE clock.
		mmw 0x40023830 0x00000010 0x00000010

		switch [$_chipname.tpiu cget -port-width] {
			1 {
				# Set TRACE_IOEN; TRACE_MODE to sync 1 bit; GPIOE[2-3] to AF0
				mmw 0xE0042004 0x00000060 0x000000c0
				mmw 0x40021020 0x00000000 0x0000ff00
				mmw 0x40021000 0x000000a0 0x000000f0
				mmw 0x40021008 0x000000f0 0x00000000
			  }
			2 {
				# Set TRACE_IOEN; TRACE_MODE to sync 2 bit; GPIOE[2-4] to AF0
				mmw 0xE0042004 0x000000a0 0x000000c0
				mmw 0x40021020 0x00000000 0x000fff00
				mmw 0x40021000 0x000002a0 0x000003f0
				mmw 0x40021008 0x000003f0 0x00000000
			  }
			4 {
				# Set TRACE_IOEN; TRACE_MODE to sync 4 bit; GPIOE[2-6] to AF0
				mmw 0xE0042004 0x000000e0 0x000000c0
				mmw 0x40021020 0x00000000 0x0fffff00
				mmw 0x40021000 0x00002aa0 0x00003ff0
				mmw 0x40021008 0x00003ff0 0x00000000
			  }
		}
	} else {
		# Set TRACE_IOEN; TRACE_MODE to async
		mmw 0xE0042004 0x00000020 0x000000c0
	}
}

$_CHIPNAME.tpiu configure -event pre-enable "_proc_pre_enable_$_CHIPNAME.tpiu $_CHIPNAME"

$_TARGETNAME configure -event reset-init {
	# Configure PLL to boost clock to HSI x 4 (64 MHz)
	mww 0x40023804 0x08012008   ;# RCC_PLLCFGR 16 Mhz /8 (M) * 128 (N) /4(P)
	mww 0x40023C00 0x00000102   ;# FLASH_ACR = PRFTBE | 2(Latency)
	mmw 0x40023800 0x01000000 0 ;# RCC_CR |= PLLON
	sleep 10                    ;# Wait for PLL to lock
	mmw 0x40023808 0x00001000 0 ;# RCC_CFGR |= RCC_CFGR_PPRE1_DIV2
	mmw 0x40023808 0x00000002 0 ;# RCC_CFGR |= RCC_CFGR_SW_PLL

	# Boost JTAG frequency
	adapter speed 8000
}

$_TARGETNAME configure -event reset-start {
	# Reduce speed since CPU speed will slow down to 16MHz with the reset
	adapter speed 2000
}
```
## Optionales Terminal  
  
Eigentlich wird der FTDI nicht benötigt - sweidinger hatte diesen als weiteren Programmier Adapter verwendet, bei mir kam es bei ~5% write immer zum Abbruch. Ich habe ihn dann nur noch parallel zum Raspberry als Terminal Adapter mit Putty als Software verwendet. Das war während der Entwicklung hilfreich. Die UART Befehle lassen sich dann einfach eintippen u. die Rückmeldung kommt prompt. 
  
![Putty](images/Screenshot%202026-12-01%20112230.png) ![Putty](images/Screenshot%202026-12-01%20112239.png) ![Putty](images/Screenshot%202026-12-01%20112254.png)


## Verkabeln u. Platinenbelegung  
  
Sicherheitshalber Mainboard Version prüfen:  
![Mainboard Version](images/chitu_Mainboard_front_version.png)
  
Auf der Rückseite lässt sich die Pinbelegung der Schnittstelle identifizieren:    
![Mainboard UART identifizieren](images/chitu_Mainboard_back.png)

Nein, die SCRN Schnittstelle ist die falsche! Ich habe die lange Stiftleiste benutzt:
![Mainboard SCRN ist Falsch](images/chitu_Mainboard_scrn.png)  

An die lange Stiftleiste habe ich den FTDI u. den Raspberry Pi parallel angeschlossen gehabt. Die gelbe Leitung habe ich vormals an BOOT0 benutzten müssen um den Bootloader zu reparieren, das sollte mit der hier veröffentlichten Version nicht nötig sein. Also die gelbe Leitung sollte auf RST, auch wenn sie im nächsten Bild vom Raspberry als BOOT0 deklariert ist.:
![Mainboard Wiring](images/wire_chitu.png)
  
Hier der Anschluß der Gegenseite, also am Raspberry Pi. Die gelbe Leitung an GPIO 25 schaltet je nach Verwendung den RST oder BOOT0:
![Raspberry Wiring](images/wire_raspberry.png)  

Optional: Der FTDI als TerminalAdapter wird wie nachfolgend angeschlossen Hinweis es sind wohl billige FTDI im Umlauf die einen 5V Signalpegel haben. Um **Schäden zu vermeiden** sollte der Signalpegel nur 3,3V haben:  
![FTDI Wiring](images/ftdi.png)  

Später komme ich zum ESP32 der das chitu Mainboard steuert, da ich hier schon über die Verdrahtung schreibe und das meiner Meinung hier gut hinpasst komme ich gleich zur Belegung des ESP32:  
![ESP32-S3 SuperMini Wiring](images/Solder_Supermini.png)  
  
Die Gegenseite habe ich an dem EXT Anschluß hergestellt, der die parallele UART-Verbindung zur Stiftleiste ist:
![Mainboard EXT](images/chitu_Mainboard_ext.png)  

Hier mit gestecken JST Stecker. Den Supermini habe ich einfach mit Kabelbinder an freier Stelle befestigt. Sicherlich lässt sich dafür noch ein Halter ausdrucken...
![Mainboard EXT JAST](images/JST_Supermini.png)  

**Belegung**
Bei allen Anschluß arbeiten sind natürlich vorsichtshalber immer alle Geräte auszuschalten! Noch mal die Erinnerung der chitu hat im Inneren **230V Netzspannung** - einzelne Anschlußterminals u. Crimps sind hier nicht zu 100% gegen Berührung geschützt!

Raspberry:  
  
| Raspberry | | Leitung | chitu |
| --- | --- | --- | --- |
| Pin 23 | GPIO11 | blaue Leitung | TCK |
| Pin 24 | GPIO8 | grüne Leitung | DIO |
| Pin 6     | GND | blaue Leitung | GND |
| Pin 25 | GPIO25 | gelbe Leitung | RST |

Optional FTDI:  
  
| FTDI | Leitung | chitu |
| --- | --- | --- |
| TXD | orange Leitung | RX |
| RXD | rote Leitung | TX |
| GND | lila Leitung | GND |

ESP32-S3 Supermini:

| ESP32 | JST-Pin | Leitung | chitu EXT JST-Anschluß|
| --- | --- | --- | --- |
| GND | 1 | schwarze Leitung | GND |
| RX | 2 | schwarz-rote Leitung | TX |
| TX | 3 | gelbe Leitung | RX |
| 5V | 4 | rote Leitung | 5V |

## Mod-Firmware flashen
Nach den Anschlußarbeiten muss sich die Mod-Firmware natürlich auf dem Raspberry befinden - per SSH wird der Flashvorgang gestartet, [user] Verzeichnis 2x im Befehl anpassen! *Hier wird bewusst der Bootloader unangetastet, die Mod-Firmware ist also nur ein Teil der Hersteller-Firmware, ein umbenennen in update.GZH u. per USB klappt nicht!*:
  
```
sudo openocd -c "adapter driver linuxgpiod" -f interface/raspberrypi-gpio-connector.cfg -c "transport select swd" -f target/stm32f4x.cfg -c "adapter gpio srst -chip 0 25 -active-low" -c "reset_config srst_only srst_nogate connect_assert_srst" -c "init" -c "reset halt" -c "flash write_image erase /home/[user]/chitu/E1_v1_2_0_UART_Mod_Final.bin 0x08000000" -c "verify_image /home/[user]/chitu/E1_v1_2_0_UART_Mod_Final.bin 0x08000000" -c "shutdown"
```
  
Anschließend einen Reset durchführen, dazu kann man den RESET Taster auf dem chitu Mainboard betätigen oder nachfolgenden Befehl:  
```
sudo openocd -c "adapter driver linuxgpiod" -f interface/raspberrypi-gpio-connector.cfg -c "transport select swd" -f target/stm32f4x.cfg -c "adapter gpio srst -chip 0 25 -active-low" -c "reset_config srst_only srst_nogate connect_assert_srst" -c "init" -c "reset run" -c "shutdown"
```
  
*Der Flashvorgang sollte nach max. 2min durch sein - Bei einem Flashvorgang nach Herstelleranleitung habe ich gar keine Rückmeldung bekommen u. ich habe es nicht geschafft mir das Teil durch einen Reset zu bricken.*   
  
## Installation ESPbuilder u. flashen des ESP32
  
Von der Seite `https://esphome.io/install/` den ESPHome Device Builder installieren. Wenn man diesen nach der Installation startet, dann landet man hier:
  
![1 ESPhomeBuilder](images/1espbuilder.png) 
  
Von github den Ordner Firmware\ESPhome herunterladen. Entweder entpackt man den direkt in sein C:\Users\Username\esphome oder lädt die chitu-e1.yaml per Drag'n'Drop
  
![2 ESPhomeBuilder](images/2espbuilder.png) 

Die secrets.yaml sollte noch mit den eigenen Passwörtern u. WLAN SSID versehen werden u. danach sollte das so aussehen:  
  
![3 ESPhomeBuilder](images/3espbuilder.png) 
  
Selbstverständlich kann man auch auf Bearbeiten klicken u. seine Passwörter dort eingeben - das sollte selbsterklärend sein. Wer es braucht, der kann noch ein Webpasswort für die Weboberfläche vergeben:  
  
![4 ESPhomeBuilder](images/4espbuilder.png) 

Kurz auf die 3 Punkte u. validieren:   
  
![5 ESPhomeBuilder](images/5espbuilder.png) 
  
Dann installieren:  

![6 ESPhomeBuilder](images/6espbuilder.png) 
  
![8 ESPhomeBuilder](images/8espbuilder.png) 
  
ESP32-S3 mit USB einstecken u. dem Builder via Win11 den Zugriff erlauben:
  
![9 ESPhomeBuilder](images/9espbuilder.png) 

Es öffnet sich dann ein Terminalfenster - wie man hier sieht habe ich mich mit einem ESP32-C3 vergriffen...
  
![10 ESPhomeBuilder](images/10espbuilder.png) 
  
Wenn man denn aber einen ESP32-S3 nimmt, dann funktioniert das u. man kann auf die Weboberfläche des ESP32 zugreifen. Die Oberfläche ist dem Touchscreen nachempfunden. Die Anzeige bzw. die Wertaktualisierung ist bewusst träge konzipiert, das soll verhindern das es zu sog. Race Conditions kommt. Jeder Befehl ist entprellt. Bei jeder Eingabe wird nach absetzen des UART Befehl die Ansicht aktualisiert. Die Aktuallisierungszeit kann unter Einstellungen geändert werden, 15s sind voreingestellt. Zusätzlich gibt es noch einen Aktualisieerungsbutton. Mit einem Snapmaker U1 funktioniert der vollständig automatische Start per auslesen der Moonraker Api bislang erwartungsgemäß. In den Einstellungen kann ein Tool-Material-Mapping vorgenommen werden, das kühlere Material in der Kammer setzt die Temperatur bzw. hat Vorrang. *Einschrändkung:* Wenn der Snapmaker U1 nur ein Filament benutzt, dann wird für dieses Filament die Kammer geheizt, d.h. der Benutzer muss trotzdem mitdenken! Brände erwarte ich dennoch nicht, jedoch könnten die Eigenschaften eines "kühleren Material" unter einer zu hohen Trocknungstemperatur leiden. Wenn eine Kammer gar nicht durch den Snapmaker U1 benutzt wird, dann wird sie trotzdem für 30min auf 35° geheizt.:  
  
![1 ESPhome chitu](images/Screenshot%202026-12-01%20155715.png) 
  
Hier sind die wesentlichen aus Moonraker gewonnenen Daten, außerdem lässt sich ein Zeit Zuschlag also eine Nachlaufzeit pro Kammer einstellen. 
Die maximale Laufzeit ist wie die OEM Laufzeit 4Tage 3h 59min - ungetested ist, was passiert wenn die Druckzeit länger ist. Bei meinen Tests mit anderen Limits wurde gar nicht getrocknet.
  
![1 ESPhome chitu](images/Screenshot%202026-12-01%20155724.png) 

Ich habe ein kleines UART Terminal integriert - hier können ähnlich wie mit FTDI Adapter u. Putty UART Befehle abgesetzt und gelesen werden: 
	
![1 ESPhome chitu](images/Screenshot%202026-12-01%20155729.png) 
  
Unter Einstellungen ist die Adresse des Snapmaker U1 / Moonraker einzutragen. Grundsätzlich sollte der ESP32 auch mit anderen Klipper / Moonraker Druckern laufen, die Besonderheit hier ist die Zurodnung der Toolheads pro Kammer. Diese Kann man hier nach beliebem dem Toolhead bzw. Feeder zuordnen. Da der chitu bei mir auf der rechten Seite steht, sind bei mir Kammer 1 u. 2 vertauscht. Der Abbruchtimer ist die Nachlaufzeit / Timeout für den chitu, falls der Druck abgebrochen wird oder der Drucker mit einem Error abstürzt. Die Kammerverzögerung ist die Entprellzeit zwischen den UART Befehlen. Für nicht kompatibele Moonraker Drucker kann man sich grundsätzlich die Mühe machen u. die ESPhome Firmware komplett anpassen oder man schaltet den "Automatismus" einfach aus. 
   
![1 ESPhome chitu](images/Screenshot%202026-12-01%20155739.png) 

Die hochgeladene *chitu_ui.js* ist noch ungetested, ich habe sie noch kurz durch die KI für Englisch u. Deutsch anpassen lassen. Falls es Probleme gibt, die letzte  getestete *chitu_ui -Deutsch.js* verwenden.  

## Netzwerk Sicherheit
  
Grundsätzlich empfiehlt es sich ein zusätzliches Gäste u. IOT-Netz zu haben. Ich habe dem ESP32 eine feste IP via Fritz.box vergeben u. den Internetzugriff gesperrt. Wie bereits geschrieben kann der ESP32 mit einem Webpasswort geschützt werden. Solange er das nicht ist können die Befehle auch in die Adressezeile eingetragen werden. Das sind keine echten Webhooks. Die kann man sicherlich auch per Builder nachrüsten, aber auch die ["unechten Webhooks"](Browser.odt) könnte man ggf. für andere Drucker als den U1 per Startscript nutzen.   

![Fritzbox](images/fritz.png) 

# ToDo maybe later...
## Langzeittest  / Wechselwirkungen
## Projektdokumentation
Die automatische Projektdokumentation "Chitu_E1_Projektdokumentation.odt" hier einpflegen

