---
type: cheatsheet
slug: "git-github"
titel: "Git & GitHub Quick-Reference Cheat Sheet"
vak: "ALGEMEEN"
semester: "SEM1"
gerelateerde_vakken: ["PRGB", "PRG1", "PRG2", "WEB1", "WEB2", "WEB3"]
tags: ["git", "github", "gitflow", "commits", "gitignore", "branches"]
---

# Git & GitHub Quick-Reference Cheat Sheet

Beknopt, printvriendelijk spiekbriefje voor dagelijks gebruik van Git en GitHub over alle semesters heen. Voor een uitgebreide uitleg per stap, raadpleeg het [Handboek: Van start met Git & GitHub](/content/werkwijzers/git-github-handboek) of de [Werkwijzer: Git & GitHub Team Workflow](/content/werkwijzers/git-github-workflow).

---

## 1. Eenmalige Configuratie

| Actie | Commando |
| :--- | :--- |
| Gebruikersnaam instellen | `git config --global user.name "Voornaam Achternaam"` |
| E-mailadres instellen | `git config --global user.email "voornaam.naam@student.hogent.be"` |
| Standaard branch op `main` zetten | `git config --global init.defaultBranch main` |
| Hoofdletterongevoelig (Windows) | `git config --global core.ignoreCase true` |
| Huidige instellingen bekijken | `git config --list` |

---

## 2. Dagelijkse Basisworkflow

| Actie | Commando |
| :--- | :--- |
| Nieuwe lokale repository starten | `git init` |
| Bestaande remote repository clonen | `git clone <url>` |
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
| Eerste keer pushen (+ tracking) | `git push -u origin main` |
| Pushen naar remote | `git push` |
| Wijzigingen binnenhalen & mergen | `git pull` |

---

## 4. Branches & Gitflow

| Actie | Commando |
| :--- | :--- |
| Alle lokale branches tonen | `git branch` |
| Nieuwe branch maken & wisselen | `git switch -c <naam>` *(of `git checkout -b <naam>`)* |
| Nieuwe branch aftakken van `dev` | `git checkout -b feature/<naam> dev` |
| Wisselen van branch | `git switch <naam>` *(of `git checkout <naam>`)* |
| Branch mergen in huidige branch | `git merge <bron-branch>` |
| Tag aanmaken op release commit | `git tag -a v1.0.0 -m "Release 1.0.0"` |
| Lokale branch verwijderen | `git branch -d <naam>` |
| Remote branch verwijderen | `git push origin --delete <naam>` |

### Gitflow Overzicht

| Branch Type | Prefix / Naam | Aftakken van | Mergen in |
| :--- | :--- | :--- | :--- |
| **Productie** | `main` | — | — *(blijft altijd bestaan)* |
| **Integratie** | `dev` / `develop` | `main` | `main` *(via release)* |
| **Feature** | `feature/kebab-case` | `dev` | `dev` |
| **Release** | `release/release-1.3` | `dev` | `main` (+ tag) **én** `dev` |
| **Hotfix** | `hotfix/hotfix-1.3.1` | `main` | `main` (+ tag) **én** `dev` *(of open release)* |

---

## 5. Fixes & Probleemherstel

| Situatie | Commando's |
| :--- | :--- |
| **Bestand unstagen** (uit staging halen) | `git restore --staged <bestand>` *(of `git reset <bestand>`)* |
| **Alle lokale wijzigingen wegwerpen** *(Clean Working Tree)* | `git reset` → `git checkout .` → `git clean --force` |
| **Gepushte commit veilig terugdraaien** *(behoudt history)* | `git revert <commit-hash>` |
| **Lokale commits terugdraaien** *(houdt wijzigingen in map)* | `git reset <commit-hash>` |
| **Lokale commits + wijzigingen wissen** *(Opgelet: onomkeerbaar)* | `git reset --hard <commit-hash>` |
| **Eén commit naar andere branch kopiëren** | `git switch <doel>` → `git cherry-pick <commit-hash>` |
| **Merge conflict in Pull Request lokaal oplossen** | `git switch <feature>` → `git merge main` → oplossen → `git add .` → `git commit` → `git push` |

---

## 6. Commit Message Conventies

Test elke titel met: *"If applied, this commit will **[titel]**"*

- **Engels** gebruiken.
- **Max. 50 karakters** (harde limiet: 72).
- **Hoofdletter** aan het begin (of Conventional Commits prefix zoals `feat:`, `fix:`, `docs:`, `refactor:`), **geen punt** op het einde.
- **Gebiedende wijs** (bv. `Add`, `Fix`, `Update`, `Remove`, `Refactor`).
- **Issue automatisch sluiten:** voeg `Closes #12`, `Fixes #12` of `Resolves #12` toe.

---

## 7. `.gitignore` Spiekbriefje

Plaats in de **root** van je repository (zonder `.txt`-extensie):

```text
# Commentaar
geheim.txt          # Specifiek bestand overal negeren
bin/                # Volledige map negeren (altijd eindigen met /)
obj/
node_modules/
.env                # Lokale secrets nooit committen
*.pdf               # Alle bestanden met deze extensie negeren
!docs.pdf           # Uitzondering: dit bestand toch meenemen
```
