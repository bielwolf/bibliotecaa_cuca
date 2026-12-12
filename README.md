# Biblioteca CUCA

## Visão geral

A Biblioteca CUCA é uma aplicação web para consulta e gerenciamento do acervo da Rede CUCA. O projeto é organizado como um monorepo com uma API separada da interface web:

- **Backend:** FastAPI, SQLAlchemy e PostgreSQL hospedado no Supabase.
- **Frontend:** React com Vite e TanStack Router/Query.
- **Hospedagem:** backend no Render e frontend na Vercel.

## Unidades da Rede CUCA

- José Walter
- Barra
- Mondubim
- Jangurussu
- Pici

## Estrutura do projeto

```text
biblioteca_cuca/
├── backend/    # API FastAPI
└── frontend/   # Aplicação React + Vite/TanStack
```

## Variáveis de ambiente

Os arquivos de ambiente locais não devem ser versionados.

### Backend

Configure `backend/.env` ou as variáveis do serviço no Render:

```env
SUPABASE_URL=<URL da conexão PostgreSQL/Supabase>
CORS_ORIGINS=<origens permitidas separadas por vírgula>
```

Exemplo local de `CORS_ORIGINS`:

```env
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Em produção, use a URL pública do frontend na variável `CORS_ORIGINS`. Não coloque no repositório usuários, senhas ou outras credenciais reais.

### Frontend

Configure `frontend/.env` ou as variáveis de ambiente da Vercel:

```env
VITE_API_URL=<URL pública do backend>
```

Informe a URL do backend sem barra no final. Por exemplo:

```env
VITE_API_URL=https://biblioteca-cuca.onrender.com
```

## Executar localmente

### Backend

No diretório raiz, em um terminal:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn app.main:app --reload
```

A API ficará disponível em `http://127.0.0.1:8000` e a documentação interativa em `http://127.0.0.1:8000/docs`.

Para criar ou atualizar os livros e exemplares de demonstração no banco configurado em `SUPABASE_URL`, execute a partir da raiz do projeto:

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python seed_livros.py
```

### Frontend

Em outro terminal, no diretório raiz:

```powershell
cd frontend
npm install
npm run dev
```

O frontend ficará disponível em `http://localhost:5173` por padrão.

## Deploy em produção

### Render: backend

1. Crie um serviço Web no Render a partir deste repositório.
2. Configure o diretório raiz do serviço como `backend`.
3. Instale as dependências com:

   ```text
   pip install -r requirements.txt
   ```

4. Configure o comando de inicialização:

   ```text
   uvicorn app.main:app --host 0.0.0.0 --port $PORT
   ```

5. Cadastre `SUPABASE_URL` e `CORS_ORIGINS` nas variáveis de ambiente do Render.

### Vercel: frontend

1. Importe o repositório na Vercel.
2. Configure o diretório raiz do projeto como `frontend`.
3. Use o framework Vite.
4. Cadastre `VITE_API_URL` com a URL pública do backend, sem barra no final.
5. Faça o deploy e adicione o domínio da Vercel em `CORS_ORIGINS` no backend.
