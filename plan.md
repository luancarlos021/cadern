# Plano de Inicialização do Projeto - Cadern Site (Totalmente Dockerizado)

Este plano descreve as etapas para inicializar e configurar o portal institucional com **Next.js 15+ (Frontend)**, **Strapi v5 (Backend CMS)**, **PostgreSQL 16+ (Banco de Dados)** e **Nginx (Proxy Reverso)** de forma **100% isolada e executada via Docker**, garantindo que nenhuma ferramenta (além do próprio Docker e Docker Compose) precise ser instalada na máquina local.

---

## Estrutura de Diretórios Alvo

```text
/ (raiz do projeto)
├── CLAUDE.md (existente)
├── plan.md (este arquivo de planejamento)
├── docker-compose.yml (orquestração do desenvolvimento)
├── .env.example (modelo de variáveis de ambiente globais)
├── nginx/
│   ├── Dockerfile
│   └── default.conf
├── strapi/
│   ├── Dockerfile.dev
│   └── (arquivos do Strapi gerados via Docker)
└── frontend/
    ├── Dockerfile.dev
    └── (arquivos do Next.js gerados via Docker)
```

---

## Etapas de Execução

### Passo 1: Criação da Estrutura de Rede e Volumes no `docker-compose.yml` inicial
Criaremos um arquivo `docker-compose.yml` básico contendo apenas o serviço **PostgreSQL 16** e redes compartilhadas para suportar a criação inicial e testes de conexão.

### Passo 2: Inicialização do Strapi v5 (Backend) via Docker
Como não queremos rodar `npx` localmente, usaremos uma imagem Docker temporária do Node para inicializar o Strapi diretamente no volume mapeado na pasta `./strapi`.

**Comando planejado:**
```bash
docker run --rm -it \
  -v "$(pwd)/strapi:/opt/app" \
  -w /opt/app \
  node:20-alpine \
  sh -c "npx create-strapi-app@5.47.1 . --quickstart --no-run --dbclient=postgres"
```
*Nota: Fixaremos a versão do Strapi para 5.x garantindo compatibilidade com o CLAUDE.md. Usaremos a flag `--dbclient=postgres` ou passaremos as variáveis correspondentes.*

### Passo 3: Inicialização do Next.js 15+ (Frontend) via Docker
Assim como no backend, utilizaremos um container temporário de Node para instalar o boilerplate do Next.js 15 na pasta `./frontend`.

**Comando planejado:**
```bash
docker run --rm -it \
  -v "$(pwd)/frontend:/opt/app" \
  -w /opt/app \
  node:20-alpine \
  sh -c "npx create-next-app@15.0.3 . --ts --tailwind --eslint --app --src-dir --import-alias '@/*' --use-npm"
```

### Passo 4: Criação dos Dockerfiles de Desenvolvimento
* **`strapi/Dockerfile.dev`**: Baseado em `node:20-alpine`, configurado para expor a porta `1337` e rodar `npm run develop`.
* **`frontend/Dockerfile.dev`**: Baseado em `node:20-alpine`, configurado para expor a porta `3000` e rodar `npm run dev`.
* **`nginx/Dockerfile`**: Customizado para copiar as configurações de proxy.

### Passo 5: Configuração Completa do `docker-compose.yml`
Conectaremos todos os containers:
* **`postgres`**: Porta interna `5432` (mantenha oculta do host por segurança, acessível apenas via rede do Docker).
* **`strapi`**: Depende de `postgres`. Porta interna `1337`.
* **`frontend`**: Depende de `strapi`. Porta interna `3000`.
* **`nginx`**: Depende de `frontend` e `strapi`. Exporá as portas públicas `80` e `443` (para simular HTTPS futuramente).

### Passo 6: Criação das Configurações do Nginx
Definição das regras de proxy no arquivo `nginx/default.conf`:
* Requisições para `/` e rotas do Next.js vão para o container `frontend:3000`.
* Requisições para `/api`, `/admin` e assets de upload do Strapi vão para o container `strapi:1337`.

### Passo 7: Teste e Validação
Executaremos `docker compose up --build` para subir todo o ecossistema e validar se:
1. O Strapi conecta corretamente ao PostgreSQL.
2. O Next.js inicializa e o Nginx serve ambos na porta `80`.

---

## Decisões de Arquitetura e Segurança
* **Estrito Isolamento**: Todas as ferramentas de compilação, pacotes, e execuções estarão contidas em containers Docker Alpine para performance.
* **Segurança de Banco de Dados**: A senha do banco de dados não será "hardcoded" nos Dockerfiles, utilizando variáveis de ambiente que serão salvas apenas no `.env` (ignorado pelo Git).
* **Persistência de Dados**: Volumes nomeados serão criados no Docker para manter os dados do PostgreSQL (`postgres_data`) e de mídias do Strapi de forma persistente.
