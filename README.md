# S&S Automotive Solutions — App 2.0 (lokale testversie)

Deze PWA is bedoeld als lokaal bedrijfsbeheersysteem. Gegevens worden bewaard in de browseropslag op het toestel; er is geen Supabase- of cloudaccount ingebouwd.

## Inbegrepen in deze testbuild
- Dashboard met omzet excl. btw, inkoopwaarde van verkochte artikelen, brutowinst en brutomarge.
- Klantenbeheer.
- Artikelenbeheer met aankoopprijs, verkoopprijs, beginvoorraad en minimumvoorraad.
- Manueel inboeken en uitboeken met voorraadgeschiedenis.
- Prijsgeschiedenis bij aanpassing van aankoop- of verkoopprijs.
- Facturen maken, bewerken, afdrukken/bewaren als PDF, annuleren, heractiveren en verwijderen.
- Automatische voorraadvermindering bij actieve facturen en voorraadterugzetting bij annuleren/verwijderen.
- Kortingen per factuurregel en een bijkomende factuurkorting in procent of vast bedrag.
- Historische inkoopprijs per factuurregel als kostprijssnapshot.
- Lokale JSON-back-up en terugzetten.
- Rood, zwart en wit met het aangeleverde S&S-logo als app- en merkicoon.

## Installatie
1. Pak de ZIP uit op een computer.
2. Plaats de bestanden op een HTTPS-host die statische bestanden serveert, of gebruik een lokale ontwikkelserver.
3. Open de HTTPS-link in Safari op de iPhone.
4. Kies Delen → Zet op beginscherm.

Een service worker/PWA-installatie werkt niet betrouwbaar via `file://` of door de ZIP rechtstreeks in Safari te openen. De gebruiker vroeg om lokale gegevensopslag; deze app synchroniseert niet automatisch tussen toestellen.

## Belangrijke testwaarschuwing
Dit is een testbuild, geen gevalideerd boekhoudpakket. Test met fictieve klanten, artikelen en facturen. Bewaar regelmatig een back-up. Controleer factuurnummering, btw-behandeling en wettelijke factuurvereisten met een boekhouder voordat je officiële facturen uitstuurt.
