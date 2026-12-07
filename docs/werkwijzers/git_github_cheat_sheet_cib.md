# Git & GitHub Cheat Sheet

![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white) ![Cheat Sheet](https://img.shields.io/badge/Quick-Reference-2ea44f?style=flat-square)

*Beknopt naslagwerk gebaseerd op de cursus Continuous Integration Basics*

---

## 1. Eenmalige Configuratie

| Actie | Commando |
| :--- | :--- |
| Gebruikersnaam instellen | `git config --global user.name "Voornaam Achternaam"` |
| E-mailadres instellen | `git config --global user.email "voornaam.naam@student.hogent.be"` |
| Hoofdletterongevoelig (Windows) | `git config --global core.ignoreCase true` |
| Huidige instellingen bekijken | `git config --list` |

---

## 2. Dagelijkse Basisworkflow

| Actie | Commando |
| :--- | :--- |
| Nieuwe lokale repo starten | `git init` |
| Bestaande remote repo clonen | `git clone <url>` |
| Status van bestanden bekijken | `git status` |
| Eén bestand stagen | `git add <bestand>` |
| Alle gewijzigde bestanden stagen | `git add .` |
| Gestagede bestanden committen | `git commit -m "Add login form"` |
| Commit met titel én body | `git commit -m "Titel" -m "Uitleg waarom"` |
| Geschiedenis bekijken (kort) | `git log --oneline` |
| Wie wijzigde welke regel? | `git blame <bestand>` |

---

## 3. Remotes & Synchroniseren

| Actie | Commando |
| :--- | :--- |
| Remotes bekijken | `git remote -v` |
| Remote toevoegen | `git remote add origin <url>` |
| Remote verwijderen | `git remote rm origin` |
| Eerste keer pushen (+ tracking) | `git push -u origin main` *(of `master`)* |
| Pushen naar remote | `git push` |
| Wijzigingen binnenhalen & mergen | `git pull` |

---

## 4. Branches & Gitflow

| Actie | Commando |
| :--- | :--- |
| Alle lokale branches tonen | `git branch` |
| Nieuwe branch maken & wisselen | `git checkout -b <naam>` |
| Nieuwe branch aftakken van `dev` | `git checkout -b feature/<naam> dev` |
| Wisselen van branch | `git checkout <naam>` |
| Branch mergen in huidige branch | `git merge <bron-branch>` |
| Tag aanmaken op release commit | `git tag -a 1.0 -m "Release 1.0"` |
| Lokale branch verwijderen | `git branch -d <naam>` |
| Remote branch verwijderen | `git push origin --delete <naam>` |

### Gitflow Overzicht

| Branch Type | Prefix / Naam | Aftakken van | Mergen in |
| :--- | :--- | :--- | :--- |
| **Productie** | `main` / `master` | — | — *(blijft altijd bestaan)* |
| **Integratie** | `dev` / `develop` | `main` | `main` *(via release)* |
| **Feature** | `feature/kebab-case` | `dev` | `dev` |
| **Release** | `release/release-1.3` | `dev` | `main` (+ tag) **én** `dev` |
| **Hotfix** | `hotfix/hotfix-1.3.1` | `main` | `main` (+ tag) **én** `dev` *(of open release)* |

---

## 5. Fixes & Problemen Oplossen

| Situatie | Commando's |
| :--- | :--- |
| **Bestand unstagen** (uit staging halen) | `git reset <bestand>` *(of `git reset` voor alles)* |
| **Alle lokale wijzigingen wegwerpen** *(Clean Working Tree)* | `git reset` → `git checkout .` → `git clean --force` |
| **Gepushte commit veilig terugdraaien** *(behoudt history)* | `git revert <commit-hash>` |
| **Lokale commits terugdraaien** *(houdt wijzigingen in map)* | `git reset <commit-hash>` |
| **Lokale commits + wijzigingen wissen** *(onomkeerbaar!)* | `git reset --hard <commit-hash>` |
| **Eén commit naar andere branch kopiëren** | `git checkout <doel>` → `git cherry-pick <commit-hash>` |
| **Merge conflict in Pull Request lokaal oplossen** | `git checkout <feature>` → `git merge dev` → oplossen → `git add .` → `git commit` → `git push` |

---

## 6. Commit Message Conventies

Test elke titel met: *"If applied, this commit will **[titel]**"*

* **Engels** gebruiken.
* **Max. 50 karakters** (harde limiet: 72).
* **Hoofdletter** aan het begin, **geen punt** op het einde.
* **Gebiedende wijs** (bv. `Add`, `Fix`, `Update`, `Remove`, `Refactor`).
* **Issue automatisch sluiten:** voeg `Closes #12`, `Fixes #12` of `Resolves #12` toe.

---

## 7. `.gitignore` Spiekbriefje

Plaats in de **root** van je repository (zonder `.txt`-extensie!):

```gitignore
# Commentaar
geheim.txt          # Specifiek bestand overal negeren
bin/                # Volledige map negeren (altijd eindigen met /)
obj/
*.pdf               # Alle bestanden met deze extensie negeren
!docs.pdf           # Uitzondering: dit bestand toch meenemen
```