const validateKeys = (req, res, next) => {
    const newUser = req.body

    const validKeys = ["nome"];

    for(const key in newUser){
        if(!validKeys.includes(key)){
            return res.status(400).json({messagem: `Chave ${key}, não é válida`})
        }
        if(!newUser[key]){
            return res.status(400).json({ messagem: `Chave ${key}, deve ser informada` });
        }
    }

    next();
}

module.exports = {
    validateKeys
}