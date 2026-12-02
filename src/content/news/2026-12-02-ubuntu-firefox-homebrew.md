---
slug: "ubuntu-firefox-homebrew"
title: "Ubuntu e Firefox su Switch 2? La ricerca Linux in userspace prende forma"
description: "Ubuntu-Ounce ha pubblicato un loader e una rootfs; Firefox-Ounce resta un progetto sperimentale senza release."
date: "2026-12-02"
category: homebrew
featured: false
projects: ["ubuntu-ounce","firefox-ounce"]
sources: ["https://github.com/Simonko-912/Ubuntu-Ounce","https://github.com/Simonko-912/Ubuntu-Ounce/releases/tag/0.1.0","https://github.com/shodowlo/firefox-ounce"]
---

## 🐧 Ubuntu senza avviare Linux

Ubuntu-Ounce ha pubblicato la versione 0.1.0 nella serata del 1° dicembre, con un loader NRO, un programma di test e un'immagine rootfs ARM64 Ubuntu 26.04 LTS. L'idea è far funzionare programmi Linux nello spazio utente di Horizon OS attraverso un livello che traduce le chiamate di sistema, senza avviare un vero kernel Linux.

La release dichiara la presenza di bash, coreutils, apt e altri strumenti di base. Il README, in parte ereditato dal progetto Arch, descrive test su PC e build console compilate, ma non conferma che Ubuntu funzioni già su Switch 2 reale. È quindi una prima build sperimentale, non una distribuzione Linux completa pronta all'uso.

## 🌐 Firefox-Ounce

Il repository di shodowlo si propone di portare Firefox sulla console usando un ambiente Linux all'interno di Horizon OS. È un obiettivo interessante, soprattutto per capire fino a dove possa arrivare l'ambiente homebrew.

Il progetto risale al 22 novembre e ha ricevuto un commit dedicato a Firefox il 1° dicembre. Al momento non risultano release taggate, né una dimostrazione di funzionamento su console verificata. Non va confuso con un browser già installabile.

Entrambi i progetti sono ricerca sperimentale in userspace, non un porting del kernel Linux o un nuovo exploit kernel.
