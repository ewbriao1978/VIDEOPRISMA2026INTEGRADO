const prisma = require('../config/db');


async function hello(req, res) {
    res.status(200).json({ message: 'Hello, World!' });
}

async function getFuncionarios(req, res) {
    try { 
        const funcionarios = await prisma.funcionarios.findMany();
        // select * from funcionarios
        res.status(200).json(funcionarios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function getFuncionarioById(req, res) {
    const { id } = req.params;
    try {
        const funcionario = await prisma.funcionarios.findUnique({
            where: { id: parseInt(id) }
        });

        // select * from funcionarios where id = parseInt(id)
        if (funcionario) {
            res.status(200).json(funcionario);
        } else {
            res.status(404).json({ message: 'Funcionário não encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function createFuncionario(req, res) {
    const { nome, cargo, salario } = req.body;
    try {
        const newFuncionario = await prisma.funcionarios.create({
            data: {
                nome,
                cargo,
                salario
            }
        });
        // insert into funcionarios (nome, cargo, salario) values (nome, cargo, salario)
        res.status(201).json(newFuncionario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function deleteFuncionario(req, res) {
    const { id } = req.params;
    try {
        await prisma.funcionarios.delete({
            where: { id: parseInt(id) }
        });
        // delete from funcionarios where id = parseInt(id)
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


async function updateFuncionario(req, res) {
    const { id } = req.params;
    const { nome, cargo, salario } = req.body;
    try {
        const updatedFuncionario = await prisma.funcionarios.update({
            where: { id: parseInt(id) },
            data: {
                nome,
                cargo,
                salario
            }
        });
        // update funcionarios set nome = nome, cargo = cargo, salario = salario where id = parseInt(id)
        res.status(200).json(updatedFuncionario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = {
    hello,
    getFuncionarios,
    getFuncionarioById, 
    createFuncionario,
    deleteFuncionario,
    updateFuncionario
};