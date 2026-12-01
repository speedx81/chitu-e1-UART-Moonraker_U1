Nur zur Vollständigkeit hier die Grundausstattung des Pi:

LLVM 19.1.7 installed  
Python 3.13 installed  
  
name -r   
`6.18.50+rpt-rpi-v8`
  
cat /etc/os-release  
```
PRETTY_NAME="Debian GNU/Linux 13 (trixie)"
NAME="Debian GNU/Linux"
VERSION_ID="13"
VERSION="13 (trixie)"
VERSION_CODENAME=trixie
DEBIAN_VERSION_FULL=13.7
ID=debian
HOME_URL="https://www.debian.org/"
SUPPORT_URL="https://www.debian.org/support"
BUG_REPORT_URL="https://bugs.debian.org/"
```  
apt-cache policy openocd  
```
openocd:
  Installiert:           0.12.0+rpt20250909.cd4873400-1
  Installationskandidat: 0.12.0+rpt20250909.cd4873400-1
  Versionstabelle:
 *** 0.12.0+rpt20250909.cd4873400-1 500
        500 http://archive.raspberrypi.com/debian trixie/main arm64 Packages
        100 /var/lib/dpkg/status
     0.12.0-3+b2 500
        500 http://deb.debian.org/debian trixie/main arm64 Packages
```  
openocd --version  
```
Open On-Chip Debugger 0.12.0+dev-snapshot (2026-02-16-16:07)
Licensed under GNU GPL v2
For bug reports, read
        http://openocd.org/doc/doxygen/bugs.html
```
