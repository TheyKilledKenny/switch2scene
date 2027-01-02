---
slug: "ns2-whitelist-ap"
title: "NS2 Whitelist AP: un filtro Wi-Fi locale per Switch 2"
description: "Un progetto per Linux e Home Assistant crea una rete separata che consente soltanto le destinazioni autorizzate. Nessuna garanzia contro aggiornamenti o ban."
date: "2027-01-02"
category: pc-accessori
projects: ["ns2-whitelist-ap"]
sources: ["https://github.com/not-spectre/ns2-whitelist-ap","https://github.com/not-spectre/ns2-whitelist-ap/blob/ef10663a1454a882c6c6c356e71989f37acc49f7/README.md","https://github.com/not-spectre/ns2-whitelist-ap/commit/ef10663a1454a882c6c6c356e71989f37acc49f7","https://github.com/not-spectre/ns2-whitelist-ap/commit/e2d73dd3e366b7724279f03977568aa958b28378","https://github.com/not-spectre/ns2-whitelist-ap/commit/d44e2cb4f7e51fcb136d86cfb24d23ac63d2228b","https://github.com/not-spectre/ns2-whitelist-ap/commit/f5e535f2473e5e6e622c639f3c4dfc4255e49eb5"]
cover: "images/covers/news/ns2-whitelist-ap.svg"
coverAlt: "NS2 Whitelist AP — Una rete Wi-Fi filtrata"
---

**NS2 Whitelist AP** è uno strumento indipendente che trasforma un computer Linux, anche un Raspberry Pi, in un punto di accesso Wi-Fi dedicato alla Switch 2. È pensato per chi desidera limitare le connessioni Internet della console, permettendo soltanto l'accesso a servizi scelti. Non è un jailbreak e non modifica il firmware della console.

A differenza di 90DNS, un servizio che tenta di bloccare i domini Nintendo tramite il sistema dei nomi Internet, il progetto parte dall'idea opposta: negare il traffico non autorizzato e consentire soltanto le destinazioni approvate. Occorrono un computer collegato via Ethernet e una scheda Wi-Fi disponibile. Il software è predisposto per Docker (ambiente che esegue applicazioni isolate su Linux) o come componente aggiuntivo di Home Assistant OS. L'autore indica anche Switch 1 tra i dispositivi previsti.

Il repository è stato creato il 2 gennaio alle 02:04 italiane; alle 02:38 un commit ha aggiornato il numero di versione del componente a 1.0.1. I sorgenti sono pubblici, ma non risultano release GitHub distribuite. Non abbiamo verificato direttamente il funzionamento su console: non considerarlo una protezione garantita da aggiornamenti, blocchi dell'account o comunicazioni indesiderate.

## Aggiornamento del 2 gennaio 2027 — versione 1.0.2 nei sorgenti

Il progetto corregge un problema che poteva impedire il collegamento ai servizi autorizzati quando le informazioni sugli indirizzi Internet scadevano in momenti diversi. Viene corretta anche la gestione della traduzione degli indirizzi di rete. Il README documenta una schermata del test 90DNS in cui 35 domini Nintendo risultano non risolti: è un riscontro dichiarato dall'autore, non una garanzia contro aggiornamenti o ban. La versione 1.0.2 è nei metadati del componente Home Assistant; non è stata verificata una nuova release separata.

## Approfondimento tecnico

L'architettura descritta nel README associa dnsmasq a nftables per filtrare a livello di rete le destinazioni IPv4 autorizzate. Prevede isolamento della rete locale, blocco IPv6 e risposta locale al controllo di connettività della console. L'obiettivo del comportamento fail-closed è disattivare il punto di accesso se i servizi necessari si interrompono.

Si tratta del comportamento previsto dal progetto, non di una certificazione: gli indirizzi condivisi da più servizi, la configurazione dell'host, le eccezioni al filtro e l'eventuale collegamento della console a un'altra rete sono aspetti da considerare. Non sono disponibili misurazioni indipendenti del traffico o del comportamento in caso di guasto. Il commit 1.0.1 modifica i metadati del componente Home Assistant; non dimostra l'introduzione di una nuova capacità del firewall. Il firmware numerico non è specificato.

[Repository e sorgenti](https://github.com/not-spectre/ns2-whitelist-ap) · [Documentazione](https://github.com/not-spectre/ns2-whitelist-ap/blob/ef10663a1454a882c6c6c356e71989f37acc49f7/README.md) · [Commit 1.0.1](https://github.com/not-spectre/ns2-whitelist-ap/commit/ef10663a1454a882c6c6c356e71989f37acc49f7)


### Dettagli delle correzioni 1.0.2

Il limite di validità della cache DNS di dnsmasq viene fissato a 300 secondi, mentre gli elementi del set IPv4 autorizzato di nftables scadono dopo due ore anziché una. La regola NAT in postrouting usa ora la sottorete sorgente invece dell'interfaccia di ingresso. Nel test documentato la risposta NXDOMAIN è mostrata come "unresolved", diversamente dalla risposta con indirizzo nullo utilizzata da 90DNS. Il test non dimostra l'assenza di tutto il traffico indesiderato, né copre ogni configurazione o condizione di guasto.

[Versione 1.0.2](https://github.com/not-spectre/ns2-whitelist-ap/commit/e2d73dd3e366b7724279f03977568aa958b28378) · [Correzioni firewall e DNS](https://github.com/not-spectre/ns2-whitelist-ap/commit/d44e2cb4f7e51fcb136d86cfb24d23ac63d2228b) · [Documentazione del test](https://github.com/not-spectre/ns2-whitelist-ap/commit/f5e535f2473e5e6e622c639f3c4dfc4255e49eb5)
