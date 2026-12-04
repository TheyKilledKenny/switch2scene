---
slug: "lastlight-debugging-sysprog"
title: "Lastlight e kaiHEN sysprog: debugging dei programmi di sistema"
description: "Ben216k propone report di crash leggibili e un fork di kaiHEN che estende LayeredFS."
date: "2026-12-04"
category: modding
featured: true
projects: ["lastlight","kaihen-sysprog","kaihen"]
sources: ["https://github.com/Ben216k/Lastlight/releases/tag/v1.0.0","https://github.com/Ben216k/kaihen/releases/tag/20261201.1.sysprog"]
---

Il 2 dicembre Ben216k ha pubblicato Lastlight 1.0.0 e la build separata kaiHEN 20261201.1.sysprog.

Lastlight sostituisce il componente creport e produce report non cifrati con registri, backtrace, moduli caricati e mappa della memoria. Per uno sviluppatore significa poter capire meglio dove un homebrew o una modifica si è bloccata. Non tutti i crash sono intercettabili.

Il fork sysprog estende LayeredFS ai programmi di sistema e alle applet. Non è una funzionalità della release ufficiale di kaiHEN e non conferisce nuovi privilegi kernel. I test sono dichiarati dall'autore; il firmware esatto della build non è stato accertato. L'intervento su programmi di sistema è particolarmente delicato e può compromettere stabilità e account.
