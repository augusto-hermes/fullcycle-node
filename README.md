# Nginx como Proxy Reverso com Node.js

Projeto desenvolvido para o desafio **Nginx como Proxy Reverso com Node.js** da Full Cycle.

O objetivo é criar uma aplicação utilizando Docker, onde o Nginx atua como Proxy Reverso recebendo as requisições, encaminhando para uma aplicação Node.js, que realiza a persistência dos dados em um banco MySQL.

---

## Tecnologias utilizadas

- Node.js
- Express
- Nginx
- MySQL 8.0
- Docker
- Docker Compose

---

## Arquitetura da aplicação

O fluxo da aplicação funciona da seguinte forma:

```
Usuário
   |
   |
   v
Nginx (porta 8080)
   |
   |
   v
Node.js (Express)
   |
   |
   v
MySQL
```

O usuário acessa:

```
http://localhost:8080
```

O Nginx recebe a requisição e encaminha para o container Node.js.

A aplicação Node.js:

1. Conecta no banco MySQL.
2. Cria a tabela `people` caso ela não exista.
3. Insere um novo nome a cada acesso.
4. Busca todos os registros cadastrados.
5. Retorna uma página HTML contendo:

```html
<h1>Full Cycle Rocks!</h1>
```

seguido da lista de nomes cadastrados.

---

## Estrutura do projeto

```
.
├── docker-compose.yml
│
├── node
│   ├── Dockerfile
│   ├── index.js
│   └── package.json
│
├── nginx
│   ├── Dockerfile
│   └── nginx.conf
│
└── README.md
```

---

# Como executar

## Pré-requisitos

Ter instalado:

- Docker
- Docker Compose

---

## Subindo a aplicação

Na raiz do projeto execute:

```bash
docker compose up
```

ou em segundo plano:

```bash
docker compose up -d
```

O Docker irá:

- Criar a rede dos containers.
- Criar o container do Node.js.
- Criar o container do MySQL.
- Criar o container do Nginx.
- Instalar automaticamente as dependências do Node.js.
- Criar a tabela do banco automaticamente.

Não é necessário executar:

```bash
npm install
```

nem criar tabelas manualmente.

---

# Sobre os requisitos

✅ Node.js utilizado como aplicação backend  
✅ Nginx configurado como Proxy Reverso  
✅ MySQL utilizado como banco de dados  
✅ Docker Compose para orquestração  
✅ Aplicação sobe com apenas:

```bash
docker compose up
```

✅ Aplicação disponível em:

```
http://localhost:8080
```

✅ Código versionado na branch `main`

---

Desafio desenvolvido por Augusto, seguindo os requisitos propostos pela Full Cycle.
