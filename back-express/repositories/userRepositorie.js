const fs = require("fs/promises");

const findUser = (req, res) => {
    res.json({ messagem: "metodo get" });
}

const createUser = async (req, res) => {
    const newUser = req.body

    if (!newUser?.nome) return res.json({ messagem: "nome obrigatorio" });

    console.log("body: ", newUser);
    const id = crypto.randomUUID();

    const dados = await fs.readFile("./db.json");
    const dadosConvertidos = JSON.parse(dados);

    dadosConvertidos.push({ id: id, ...newUser });

    await fs.writeFile("./db.json", JSON.stringify(dadosConvertidos));

    res.json({ messagem: dadosConvertidos });
}

const alterUser = (req, res) => {
    res.json({ messagem: "metodo put" });
}

const deleteUser = async (req, res) => {
    const { id } = req.params;

    const dados = await fs.readFile("./db.json");
    const dadosConvertidos = JSON.parse(dados);

    const newData = dadosConvertidos.filter(user => user.id !== id);

    await fs.writeFile("./db.json", JSON.stringify(newData));

    res.json({ messagem: `Usuario de id ${id} foi excluido` });
}

module.exports = {
    findUser,
    createUser,
    alterUser,
    deleteUser
}