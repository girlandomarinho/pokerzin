import express from "express";
import cors from "cors";
import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;
const DB_FILE = "./db.json";

// Configurações para o servidor
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(cors());
app.use(express.json());

// Servir arquivos estáticos (HTML, CSS, JS) da pasta 'frontend'
app.use(express.static(path.join(__dirname, '../frontend')));

// Funções auxiliares para o banco de dados
async function loadDB() {
  const data = await fs.readJson(DB_FILE);
  return data;
}

async function saveDB(data) {
  await fs.writeJson(DB_FILE, data, { spaces: 2 });
}

// Rota de cadastro
app.post("/cadastro", async (req, res) => {
  const { login, senha } = req.body;
  const db = await loadDB();

  const userExists = db.users.find(u => u.login === login);
  if (userExists) {
    return res.json({ success: false, message: "Usuário já existe!" });
  }

  db.users.push({ login, senha });
  await saveDB(db);

  res.json({ success: true, message: "Cadastro realizado com sucesso!" });
});

// Rota de login
app.post("/login", async (req, res) => {
  const { login, senha } = req.body;
  const db = await loadDB();

  const user = db.users.find(u => u.login === login && u.senha === senha);
  if (user) {
    res.json({ success: true, message: "Login realizado com sucesso!" });
  } else {
    res.json({ success: false, message: "Login ou senha inválidos!" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});