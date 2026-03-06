export class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }
    get dddUC() { return String(this.ddd).toUpperCase(); }
    get dddLC() { return String(this.ddd).toLowerCase(); }
    get numeroUC() { return String(this.numero).toUpperCase(); }
    get numeroLC() { return String(this.numero).toLowerCase(); }
}

export class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }
    get estadoUC() { return this.estado.toUpperCase(); }
    get estadoLC() { return this.estado.toLowerCase(); }
    get cidadeUC() { return this.cidade.toUpperCase(); }
    get cidadeLC() { return this.cidade.toLowerCase(); }
    get ruaUC() { return this.rua.toUpperCase(); }
    get ruaLC() { return this.rua.toLowerCase(); }
    get numeroUC() { return String(this.numero).toUpperCase(); }
    get numeroLC() { return String(this.numero).toLowerCase(); }
}

export class Cliente {
    #cpf;
    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefones = new Set();
    }
    get cpf() { return this.#cpf; }
    get cpfUC() { return this.#cpf.toUpperCase(); }
    get cpfLC() { return this.#cpf.toLowerCase(); }
    get nomeUC() { return this.nome.toUpperCase(); }
    get nomeLC() { return this.nome.toLowerCase(); }

    detalhe() {
        let desc = `Nome: ${this.nome}\n`;
        desc += `Estado: ${this.endereco.estado} cidade: ${this.endereco.cidade} rua: ${this.endereco.rua} numero: ${this.endereco.numero}\n`;
        this.telefones.forEach(t => desc += `ddd: ${t.ddd} numero: ${t.numero}\n`);
        return desc;
    }
}

export class Empresa {
    #cnpj;
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set();
        this.telefones = new Set();
    }
    get cnpj() { return this.#cnpj; }
    get cnpjUC() { return this.#cnpj.toUpperCase(); }
    get cnpjLC() { return this.#cnpj.toLowerCase(); }
    get razaoSocialUC() { return this.razaoSocial.toUpperCase(); }
    get razaoSocialLC() { return this.razaoSocial.toLowerCase(); }
    get nomeFantasiaUC() { return this.nomeFantasia.toUpperCase(); }
    get nomeFantasiaLC() { return this.nomeFantasia.toLowerCase(); }

    detalhe() {
        let out = `Razão Social: ${this.razaoSocial}\nNome fantasia: ${this.nomeFantasia}\n----------------\n`;
        this.clientes.forEach(c => out += c.detalhe() + "\n");
        return out;
    }
}