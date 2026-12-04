---
slug: "firefox-ounce-prima-release"
title: "Firefox su Switch 2: arriva la prima release pubblica"
description: "Firefox-Ounce 0.1.0 distribuisce un NRO e un'immagine ext4 per usare il browser sulla console."
date: "2026-12-04"
category: homebrew
featured: true
projects: ["firefox-ounce","ubuntu-ounce"]
sources: ["https://github.com/shodowlo/firefox-ounce/releases/tag/v0.1.0"]
---

Il 3 dicembre alle 22:08 UTC shodowlo ha pubblicato Firefox-Ounce 0.1.0. Il progetto passa dai sorgenti a una distribuzione con NRO, immagine ext4 e manifest.

## 🌐 Un browser vero, ma ancora sperimentale

Firefox ESR 153 viene eseguito come programma ARM64 attraverso un ambiente Linux LKL incorporato nel processo homebrew, con Wayland e Zink/OunceVK per la grafica. La documentazione descrive schede, profilo persistente, JavaScript JIT, WebGL, audio, video, estensioni, touch e mouse. L'immagine ext4 occupa circa 535 MB; le risorse dipendono anche dal gioco ospitante.

Il browser non offre Widevine/DRM; WebAssembly rimane in sviluppo. L'autore dichiara test sulla console con kaiHEN, ma non abbiamo una conferma indipendente. Il profilo può contenere cookie e credenziali: prudenza nell'uso di software sperimentale. Non è un exploit kernel di Horizon OS né una prova di compatibilità con 23.5.0.
