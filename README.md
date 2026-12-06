# English Notebook (wersja odświeżona)

Aplikacja Node.js + Express + Handlebars + MongoDB. Potrzebuje serwera Node (nie zadziała jako zwykła strona statyczna) i bazy MongoDB.

## 1. Baza danych

Dane (kolekcje `users`, `notes`, `rules`) NIE są w repozytorium. Stara wersja łączyła się z bazą o nazwie `test` w klastrze MongoDB Atlas.

**Jeśli stary klaster Atlas jeszcze istnieje:** zaloguj się na cloud.mongodb.com, wznów go, jeśli jest wstrzymany, i zrób eksport:

    mongodump --uri="STARY_URI" --db=test --out=./backup

Potem wgraj to do nowej bazy (darmowy klaster M0 na Atlasie wystarczy):

    mongorestore --uri="NOWY_URI" --nsFrom="test.*" --nsTo="english-notebook.*" ./backup

Hasła użytkowników są zahaszowane bcryptem, więc po imporcie dotychczasowe loginy działają bez zmian.

**Jeśli klastra już nie ma:** zacznij z pustą bazą i załóż konto w aplikacji. Same słówka trzeba będzie wpisać od nowa.

## 2. Uruchomienie lokalne

    cp .env.example .env      # uzupełnij MONGODB_URI i SESSION_SECRET
    npm install
    node --env-file=.env src/index.js

Aplikacja działa na http://localhost:3000

## 3. Wrzucenie do sieci (np. Render, Railway, Fly.io)

- Build command: `npm install`, start command: `npm start`
- Zmienne środowiskowe: `MONGODB_URI`, `SESSION_SECRET` (port ustawia hosting sam)
- W Atlasie w Network Access dopuść adresy IP hostingu (lub tymczasowo 0.0.0.0/0)

## Co zmieniono względem oryginału

- Hasło do bazy usunięte z kodu, konfiguracja przez zmienne środowiskowe
- Aktualne wersje bibliotek (Mongoose 8, Passport 0.7, Express 4.21), sesje w bazie
- Edycja i usuwanie słówek/notatek tylko dla ich właściciela (wcześniej każdy zalogowany mógł ruszać cudze rekordy)
- Quiz nie wywala się przy pustej liście słówek, drobne poprawki w JS
