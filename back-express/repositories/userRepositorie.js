const fs = require("fs/promises");

const findUser = async (req, res) => {
    const { id } = req.params;

    const dados = await fs.readFile("./db.json");
    const dadosConvertidos = JSON.parse(dados);

    if (!id) {
        res.status(200).json({ messagem: dadosConvertidos });
    } else {
        const encontrado = dadosConvertidos.find(user => user.id === id);
        if(!encontrado?.id){
            return res.status(404).json({ messagem: "Usuário não existe na base de dados" });
        }
        res.status(200).json({ messagem: encontrado });
    }
}

const createUser = async (req, res) => {
    const newUser = req.body

    console.log("body: ", newUser);
    const id = crypto.randomUUID();

    const dados = await fs.readFile("./db.json");
    const dadosConvertidos = JSON.parse(dados);

    dadosConvertidos.push({ id: id, ...newUser });

    await fs.writeFile("./db.json", JSON.stringify(dadosConvertidos));

    res.status(201).json({ messagem: dadosConvertidos });
}

const alterUser = async (req, res) => {
    const { id } = req.params;
    const dadosDoUsuario = req.body;

    const dados = await fs.readFile("./db.json");
    const dadosConvertidos = JSON.parse(dados);

    const newData = dadosConvertidos.map(user => user.id === id ? {...user, ...dadosDoUsuario} : user);

    await fs.writeFile("./db.json", JSON.stringify(newData));

    res.status(201).json({ messagem: `Usuario de id ${id} foi alterado` });
}

const deleteUser = async (req, res) => {
    const { id } = req.params;

    const dados = await fs.readFile("./db.json");
    const dadosConvertidos = JSON.parse(dados);

    const newData = dadosConvertidos.filter(user => user.id !== id);

    await fs.writeFile("./db.json", JSON.stringify(newData));

    res.status(204).json({ messagem: `Usuario de id ${id} foi excluido` });
}

module.exports = {
    findUser,
    createUser,
    alterUser,
    deleteUser
}