import { Empresa, Cliente, Telefone, Endereco } from './classes.js';

// Criando a Empresa (Parte 2)
const empEnd = new Endereco("SP", "São José dos Campos", "Av. Paulista", "1000");
const empresa = new Empresa("ABC LTDA", "Mercado Online", "12.345.678/0001-99", empEnd);

// Adicionando telefones à empresa
empresa.telefones.add(new Telefone("12", "33334444"));
empresa.telefones.add(new Telefone("12", "55556666"));

// Criando 5 Clientes (Parte 2)
const dados = [
    { n: "João", r: "Av Andrômeda", num: 987, cpf: "111.111.111-10" },
    { n: "Gabriel", r: "Av Andrômeda", num: 412, cpf: "222.222.222-20" },
    { n: "Barbara", r: "Av São João", num: 789, cpf: "333.333.333-30" },
    { n: "Márcia", r: "Av Andrômeda", num: 452, cpf: "444.444.444-40" },
    { n: "Carlos", r: "Rua Central", num: 123, cpf: "555.555.555-50" }
];

dados.forEach(d => {
    const end = new Endereco("SP", "São José dos Campos", d.r, d.num);
    const cli = new Cliente(d.n, d.cpf, end);
    
    // Adicionando 2 telefones para cada cliente
    cli.telefones.add(new Telefone("12", "99999999"));
    cli.telefones.add(new Telefone("12", "88888888"));
    
    // Vinculando cliente à empresa
    empresa.clientes.add(cli);
});

// Gerando descrição final (Parte 3)
console.log(empresa.detalhe());

//https://wwẉ.clonacartao.com
//https://wwẉ.clonacartao.com