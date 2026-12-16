# ART – work in progress

Webbverktyget ART (Arkitektur, Resurser, Tid) – uppdaterad version för granskning.

## Så här öppnar du sidan

**Enklast – i webbläsaren:** https://savscode.github.io/ART-WIP/
(kräver att GitHub Pages är påslaget för repot)

**Lokalt på din dator:**
1. Klicka på den gröna knappen **Code** > **Download ZIP** här ovanför.
2. Packa upp zip-filen (högerklicka > "Extrahera alla").
3. Dubbelklicka på `Starta ART.bat` i den uppackade mappen. Ett svart fönster öppnas och sajten startar i webbläsaren.
4. Stäng det svarta fönstret när du är klar.

Dubbelklicka inte på `index.html` – sidorna laddas dynamiskt och behöver köras via en webbserver.
Om Windows visar "Windows skyddade datorn": klicka på "Mer information" och sedan "Kör ändå".

## Vad som har ändrats

- Projektexempelbilderna är komprimerade (från ca 340 MB till ca 25 MB, max 2000 px). Kolla gärna att kvaliteten håller på en stor skärm.
- Svaren ligger nu kvar om man laddar om sidan (F5). De töms när man stänger fliken eller går tillbaka till startsidan. Tidigare försvann allt vid omladdning.
- Startsidan har fått texten "Klicka för att börja" och kan även startas med Enter/mellanslag.
- Siffrorna 1–5, "läs mer"-pilen och "Se projektexempel" går att använda med tangentbordet (Tab + Enter).
- Felmeddelanden och varningar är översatta till svenska.
- Diagrambiblioteket (ECharts) är låst till en fast version.
- Övergången från startsidan: hållbarhetsvisionen glider upp från skärmens nederkant i samma rörelse som startsidan, utan blinkning.
- Snabbnavigering i nederkant på alla sidor (utom startsidan): A, R, T, projektformulär, hållbarhetsvision och resultat.
- Cirkeldiagrammet på steg 1–3 är högerjusterat med textfälten.
- Alla fem spalterna på steg 1–3 ryms nu på en rad på vanliga laptops (från ca 1260 px fönsterbredd, t.ex. 1920×1080 med 150 % skalning i Windows). Tidigare krävdes ca 1700 px.
- Rubrik, text, "Se projektexempel", frågan, siffrorna 1–5 och Kommentarer ligger alltid på samma höjd i alla spalter på en rad, även när texterna är olika långa. Fäller man ut "läs mer" i en spalt flyttas resten av raden ner lika mycket.
- Projektformuläret har en bock som sparar och går vidare till steg 1.
- PDF-ikonen på resultatsidan är utbytt.
- Den nedladdade PDF:en följer nya mallen: nytt försättsblad med projektnamnet, ny sida om hållbarhetsvisionen, FOJAB-logga och sidnummer i nederkant på alla sidor, och innehållet på sidorna 4–7 är flyttat upp.
- Projektexemplens texter är uppdaterade enligt nya versionen av "Texter Best Practice" (december 2026). Bilderna Biodiversitet 2, Demonterbarhet 3 och Ägandeskap 3 är utbytta.

## Att dubbelkolla

- **Projektexempel Ägandeskap 3 (ECIT):** staden saknas – Word-filen har platshållaren "[stad]", så nu står bara "Inredning ECIT".

## Förslag på test

- Klicka igenom alla steg och fyll i några svar.
- Öppna "läs mer" och "Se projektexempel" på några parametrar.
- Tryck F5 mitt i – finns svaren kvar?
- Exportera PDF på sista sidan.
- Prova gärna på mobil/surfplatta också.
