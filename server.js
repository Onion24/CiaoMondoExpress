//script express hello_world

//Sezione dipendenze del progetto

//importo il modulo Express

const express = require("express");

//importo il modulo path

const path = require("path");

//express() restituisce il riferimento ad una applicazione web completa

let app = express();

//serve pre leggere i dati da req.body

app.use(express.urlencoded({ extended: true }));

//Sezione impostazione dell’app (app.set)

//imposta la porta in cui è in ascolto il server

app.set("port", process.env.PORT || 3000);

//imposta il nome dell'applicazione web

app.set("appName", "Server Web con Express");

//configurazione della cartella contenente i template

app.set("views", path.join(__dirname, "views"));

//configurazione del motore del modello template

//utilizzato nella web app ossia Pug

app.set("view engine", "pug");

//Sezione Middleweare

//Middleweare personalizzato che scopre l'oggetto request

//visualizzando non solo le sue proprietà, ma anche i suoi metodi.

app.use(function (req, res, next) {
  console.log("url: ", req.url);

  console.log("url: ", req.path);

  console.log("Request Type: ", req.method);

  console.log("Ip del client: ", req.ip);

  console.log("Hostname del client: ", req.hostname);

  console.log("Protocollo della richiesta: ", req.protocol);

  console.log("Metodo di chiamata Ajax: ", req.xhr);

  console.log("Protocollo sicuro: : ", req.secure);

  console.log("Header della richiesta: ", req.headers);

  console.log("Parametri della richiesta get: ", req.query);

  console.log("Parametri della richiesta post: ", req.body);

  next();
});

//Sezione Route

//La Route che segue viene eseguita quando arriva una richiesta get del

//client sulla risorsa home page, il server in questo caso spedisce al

//client il file html index.pug e termina la catena dell'esecuzione

//dei middleweare e delle route.

app.get("/", function (req, res) {
  //res.send("Hello, World");

  console.log("invio al client il form per accedere");

  res.render("index");
});

app.post("/benvenuto", function (req, res) {
  const nome = req.body.nome;
  const cognome = req.body.cognome;

  console.log("nome e cognome dell'utente:", nome, cognome);

  res.render("benvenuto", {
    nome: nome,
    cognome: cognome
  });
});

//Middleweare che gestisce l’errore nel caso che nessuna route vada a buon fine

app.use("/", function (req, res, next) {
  res.status(404);

  res.send("Url non presente");
});

//Avvio del server su una porta specifica

const server = app.listen(app.get("port"), function () {
  console.log("Server in ascolto");
});
