📦 Gestão de Clientes: Módulos ES6
Este projeto implementa um sistema de gestão empresarial utilizando Módulos ES6 para organizar classes de Empresa, Clientes, Endereços e Telefones com foco em encapsulamento e segurança de dados.

🛠️ Ferramentas e Instalação
Instalação via Terminal
Visual Studio Code:

Windows: winget install -e --id Microsoft.VisualStudioCode

Linux: sudo snap install --classic code

Node.js e Git (Windows):

Bash
winget install -e --id Git.Git
winget install -e --id OpenJS.NodeJS
Node.js e Git (Linux):

Bash
sudo apt update && sudo apt install git nodejs npm
🚀 Como Executar
Clone este repositório.

Garanta que o arquivo package.json está na pasta.

No terminal, execute o módulo de teste:

Bash
node main.js
🏗️ Estrutura do Módulo
Atributos Privados: #cpf e #cnpj são protegidos contra alterações externas.

Sets: As listas de telefones e clientes utilizam a estrutura Set para evitar duplicidade.

Getters UC/LC: Todos os atributos possuem métodos para retorno em caixa alta e baixa.

🔍 Onde está o Easter Egg?
linha 35 e 36 em main.js: link suspeito