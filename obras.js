const express = require("express");
const router = express.Router();

let obras = [
    { id: 1, titulo: "Mona Lisa", artista: "Leonardo da Vinci", ano: 1503, tipo: "Pintura", localizacao: "Museu do Louvre, Paris" },
    { id: 2, titulo: "O Grito", artista: "Edvard Munch", ano: 1893, tipo: "Pintura", localizacao: "Galeria Nacional, Oslo" },
    { id: 3, titulo: "David", artista: "Michelangelo", ano: 1504, tipo: "Escultura", localizacao: "Galleria dell'Accademia, Florença" }
];

router.get("/", (req, res) => {
    res.status(200).json(obras); //listar
});

router.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const obra = obras.find(o => o.id === id);
    if (!obra) return res.status(404).json({ erro: "Obra não encontrada" });
    res.status(200).json(obra);
});

//add obra
router.post("/", (req, res) => {
    const { titulo, artista, ano, tipo, localizacao } = req.body;
    if (!titulo || !artista || !ano || !tipo || !localizacao) {
        return res.status(400).json({ erro: "Preencha todos os campos" });
    }

    const novaObra = {
        id: obras.length + 1,
        titulo,
        artista,
        ano,
        tipo,
        localizacao
    };

    obras.push(novaObra);
    res.status(201).json({ mensagem: "Obra adicionada com sucesso", obra: novaObra });
});

//atualizar
router.put("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const obra = obras.find(o => o.id === id);
    if (!obra) return res.status(404).json({ erro: "Obra não encontrada" });

    const { titulo, artista, ano, tipo, localizacao } = req.body;
    if (!titulo || !artista || !ano || !tipo || !localizacao) {
        return res.status(400).json({ erro: "Preencha todos os campos" });
    }

    obra.titulo = titulo;
    obra.artista = artista;
    obra.ano = ano;
    obra.tipo = tipo;
    obra.localizacao = localizacao;

    res.status(200).json({ mensagem: "Obra atualizada com sucesso", obra });
});

//remover
router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = obras.findIndex(o => o.id === id);
    if (index === -1) return res.status(404).json({ erro: "Obra não encontrada" });

    const removida = obras.splice(index, 1);
    res.status(200).json({ mensagem: "Obra removida", obra: removida[0] });
});

//buscar
router.get("/tipo/:tipo", (req, res) => {
    const tipo = req.params.tipo.toLowerCase();
    const filtradas = obras.filter(o => o.tipo.toLowerCase() === tipo);
    if (filtradas.length === 0) {
        return res.status(404).json({ erro: "Nenhuma obra encontrada para este tipo" });
    }
    res.status(200).json(filtradas);
});

module.exports = router;
