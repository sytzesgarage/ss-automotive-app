# S&S Automotive Solutions — lokale editie v2

Deze versie verwijdert Supabase, accounts, externe scripts en cloudopslag. De administratie wordt lokaal opgeslagen in de browseropslag van het toestel. De app kan als offline-first PWA werken nadat hij één keer via een beveiligde HTTPS-link is geopend en aan het beginscherm is toegevoegd.

## Inbegrepen
- Dashboard met omzet, facturen, artikelen en lage voorraad
- Klantenbeheer
- Stockartikelen met aankoopprijs, verkoopprijs, beginvoorraad en minimumvoorraad
- Facturen met meerdere regels, hoeveelheden, korting per regel en btw per regel
- Automatische totalen en automatische vermindering van stock bij facturatie
- Afdrukken / bewaren als PDF via het afdrukvenster
- Bedrijfsgegevens op facturen
- JSON-back-up downloaden en terugzetten
- Service worker voor offline gebruik na de eerste installatie

## Belangrijke iPhone-opmerking
Een PWA op iPhone moet voor de eerste installatie via HTTPS worden geopend. Daarna kan de geïnstalleerde app offline werken en blijven de administratiegegevens lokaal op dat toestel. Deze ZIP is de bronmap; iOS installeert een map met HTML-bestanden niet rechtstreeks als native app vanuit Bestanden. Voor een echte native iOS-app is een iOS-build/signingstap nodig. Er is in deze versie geen serverdatabase of cloudopslag voor jouw bedrijfsgegevens.

## Gebruik
1. Publiceer deze map op een HTTPS-host die jij beheert of open de app in een geschikte lokale webserver-omgeving.
2. Open de link in Safari op de iPhone.
3. Kies Deel → Zet op beginscherm.
4. Open de app één keer met internet zodat de offline bestanden gecachet worden. Daarna kan de app offline gebruikt worden.
5. Ga naar Instellingen & back-up en vul je bedrijfsgegevens in. Maak regelmatig een back-upbestand.

## Gegevens en veiligheid
De data staat in lokale browseropslag. Ze wordt niet automatisch gesynchroniseerd met andere toestellen. Wis de websitegegevens van Safari niet zonder eerst een back-up te maken. Bewaar back-ups op een veilige plek.

## Let op voor officieel gebruik
Dit is een eerste administratief prototype, geen gevalideerd Belgisch boekhoud- of facturatiepakket. Laat factuurnummering, wettelijke vermeldingen, btw-behandeling en eventuele verplichtingen rond gestructureerde e-facturatie controleren voordat je echte officiële facturen uitstuurt. De factuurnummering loopt lokaal door en is niet automatisch afgestemd op alle wettelijke vereisten.
