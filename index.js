const express = require("express");

const app = express();
const port = 3000;

// Endpoint para converter decimal para binário
app.get("/to-binary/:decimal", (req, res) => {
    // Converte o parâmetro para número inteiro
    const decimal = parseInt(req.params.decimal, 10);

    // Se não for número decimal retorna um erro com status 400
    if (isNaN(decimal)) {
        return res.status(400).json({ error: "Invalid decimal number" });
    }

    // Converte o número decimal para binário
    const binary = decimal.toString(2);

    // Retorna a resposta como JSON
    res.json({ decimal, binary });
});

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});

// Para iniciar o repositório Git:
// git init;
// Para adicionar os arquivos na staging area:
// git add;
// Mensagem que desejamos deixar registrada no commit:
// git commit -m “adicionando index.js”;
// Mudando o nome da branch de master para main:
// git branch -M main;
// git remote add origin git@github.com:nome_do_usuario/nome_do_repositório.git
// git@github.com:TiagoAssolini/DecimalToBinaryJS.git
// Associando o repositório no GitHub com nosso repositório local:
// git remote add origin git@github.com:TiagoAssolini/DecimalToBinaryJS.git
// Subindo as alterações locais para o GitHub:
// git push -u origin main



// Novo endpoint para converter decimal para hexadecimal
app.get("/to-hex/:decimal", (req, res) => {
   const decimal = parseInt(req.params.decimal, 10);
    if (isNaN(decimal)) {
     return res.status(400).json({ error: "Invalid decimal number" });
   }
    // Converte para hexadecimal e deixa em maiúsculas
   const hex = decimal.toString(16).toUpperCase();
   res.json({ decimal, hex });
 });
  app.listen(port, () => {
   console.log(`Server running on http://localhost:${port}`);
 });



//  Para adicionar o arquivo que foi modificado para a staging area:
// git add index.js

// Mensagem que desejamos deixar registrada no commit:
// git commit -m "Add conversion from decimal to hexadecimal";

// Subindo as alterações locais para o GitHub:
// git push origin feature-hexadecimal.