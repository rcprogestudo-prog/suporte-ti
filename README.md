# Suporte TI

Sistema web de abertura e acompanhamento de chamados de suporte de TI. O usuário faz login, abre chamados de defeito, atribui um técnico, muda o status e exclui chamados.

## Funcionalidades

- Login com senha armazenada em hash (SHA-256)
- Abrir chamado informando cliente, tipo de atendimento, defeito e configuração da máquina
- Atribuir técnico e registrar o procedimento (cria o atendimento)
- Alterar o status do chamado
- Excluir chamado

## Stack

- Node.js e Express (servidor e API)
- SQLite com better-sqlite3 (banco em arquivo)
- HTML e JavaScript puro (interface)

## Como rodar localmente

1. Instale o Node.js.
2. Clone o repositório e entre na pasta:
   ```
   git clone https://github.com/rcprogestudo-prog/suporte-ti.git
   cd suporte-ti
   ```
3. Instale as dependências:
   ```
   npm install
   ```
4. Inicie o servidor:
   ```
   node server.js
   ```
5. Abra `http://localhost:3000/login.html` e entre com `admin` / `admin123`.

O arquivo `suporte.db` é criado sozinho na primeira execução, com as tabelas e os dados de teste.

## Arquitetura e responsabilidades (SRP)

| Arquivo | Única responsabilidade |
|---|---|
| `src/db/banco.js` | Conexão com o SQLite, criação das tabelas e dados de teste |
| `src/routes/auth.js` | Login |
| `src/routes/apoio.js` | Listas de clientes, tipos e técnicos |
| `src/routes/chamados.js` | Listar, abrir, atribuir técnico, mudar status e excluir chamados |
| `server.js` | Montar o servidor, ligar as rotas e tratar erros |
| `public/login.html` | Tela de login |
| `public/chamados.html` | Tela de chamados |

## Modelo de dados

Seis tabelas: `tecnico`, `cliente`, `tipo_atendimento`, `chamado`, `atendimento` e `usuario`.

Relação mestre-detalhe: `chamado` (mestre) e `atendimento` (detalhe). Cada atendimento liga um chamado a um técnico. Ao excluir, o atendimento é apagado primeiro e o chamado depois, dentro de uma transação.

## Uso de IA

O projeto foi feito com apoio de IA generativa (Claude). Os prompts mais significativos e os ajustes manuais estão em [docs/prompts/prompts.md](docs/prompts/prompts.md).

## Equipe

- Rafael Correia
- Vinicius Mayoneto
- Clebson Paiva
- Germano Luiz
  
