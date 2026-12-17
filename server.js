/** Labb 3 - Startkod **/

/* ********************************************************* */
/* *** Uppsättning av variabler och hjälpfunktioner. *** */

/* Läs, men förändra inte nedanstående funktioner.
 * Uppgifter kan bero på dem och du behöver veta vad uppgifterna refererar till.
 * Ändra inget i koden förrän du ser texten "Uppsättning färdig" i kommentarerna.
 */

const PORT = process.env.PORT || 3000;

// Hjälpare för id-generering (använd den i Uppgift 3)
function nextId() {
  const n = tasks.length + 1;
  return String(n).padStart(3, '0');
}

//Fördefinierad array som simulerar lagring av uppgifter
const tasks = []; // ändra inte namnet på denna variabel

/* *** Uppsättning färdig *** */

/* ********************************************************* */
/* *** Labb 3 start *** */

/* **  Uppgift 0:
 * I terminalen, kör npm install för att installera allt som krävs för att utföra och testa labben.
 ** */

/* ** Uppgift 1:
 * Importera express-modulen, skapa och starta servern.
 * Servern ska köras på porten lagrad i den *befintliga* variabeln PORT
 * Konfigurera servern så att den kan ta emot data i JSON-format.
 * Skriv din kod här nedanför: ** */

// Hämtar in Express-paketet som vi installerade så att vi kan bygga en server
const express = require('express');

// Skapar själva servern och sparar den i variabeln "server"
const server = express();

// Gör så att servern kan läsa och förstå data som skickas in i JSON-format.
server.use(express.json());

// Startar servern och får den att lyssna på den port som finns i variabeln PORT.
server.listen(PORT, () => {
  // Skriver ut ett meddelande i terminalen så att vi ser att servern är igång.
  console.log(`Server running on http://localhost:${PORT}`);
})

/* ** Uppgift 2:
 * Skapa endpointen GET /tasks.
 * Svaret ska bestå av hela tasks-arrayen, dvs. *alla* tasks.
 *
 * Skriv din kod här nedanför: ** */

// Skapar en adress (/tasks) dit man kan skicka en GET-förfrågan för att hämta alla uppgifter. 
server.get('/tasks', (_req, res) => {
  // Skickar tillbaka statuskod 200 (allt gick bra) och hela listan "tasks" i JSON-format.
  res.status(200).json(tasks);
});

/* ** Uppgift 3:
 * Skapa endpointen POST /tasks. Den ska simulera att en ny uppgift (task) skapas,
 * genom att lägga till den i tasks-arrayen.
 * En task ska ha:
 *  - id: unikt, genereras med hjälpfunktionen nextId()
 *  - title: skickas av användaren, obligatorisk
 *  - dueDate: skickas av användaren
 *  - done: om uppgiften är klar eller inte (en nyskapad uppgift är inte klar)
 * Om indata är ofullständig (t.ex. title saknas) ska servern svara med en lämplig felkod.
 * Annars ska servern svara med den skapade uppgiften och en statuskod som visar att något har skapats.
 *
 * Skriv din kod här nedanför: ** */

// Skapar en adress (/tasks) dit man kan skicka en POST-förfrågan för att lägga till en ny uppgift
server.post('/tasks', (req, res) => {
  // Hämtar ut title och dueDate ur datan som användaren skickade med
  const { title, dueDate } = req.body;

  // Kollar om title saknas (eller är tom)
  if (!title) {
    // Avbryter direkt med "return" och skickar felkod 422 (något saknas/är fel i det som skickades in).
    return res.status(422).json({ error: 'Title is required' });
  }
  // Skapar ett nytt objekt för uppgiften.
  const newTask = {
    id: nextId(), // Använder hjälpfunktionen högst upp i filen för att få ett unikt id.
    title: title,
    dueDate: dueDate,
    done: false // En helt ny uppgift är inte klar ännu.
  };
  // Lägger till den nya uppgiften sist i listan "tasks".
  tasks.push(newTask);

  // Svarar med statuskod 201 (betyder "skapad") och skickar tillbaka den nya uppgiften.
  res.status(201).json(newTask);
});

/* ** Uppgift 4:
 * Skapa en GET-endpoint för att hämta *en* task.
 * Id för önskad task ska tas emot som en url-parameter.
 * Servern ska svara med den task som hittas, eller med en lämplig felkod om ingen task med det id:t finns.
 *
 * Skriv din kod här nedanför: ** */

// Skapar en adress där :id är en platshållare för vilket id som helst (t.ex. /tasks/002).
server.get('/tasks/:id', (req, res) => {

  // Hämtar ut just det id som skrevs i URL:en.
  const id = req.params.id;

  // Letar igenom listan "tasks" för att hitta den uppgift som har exakt samma id
  const task = tasks.find((t) => t.id === id);

  // Om ingen uppgift med det id:t fanns
  if(!task) {
    // Avbryter direkt med "return" och skickar felkod 404 (hittades inte).
    return res.status(404).json({ error: 'Task not found' });
  }

  // Om uppgiften hittades skickar vi tillbaka den med statuskod 200 (allt gick bra).
  res.status(200).json(task);
});
 