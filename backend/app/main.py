import os
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload, selectinload
from app.database import get_db
from app.schemas import UsuarioCreate, UsuarioResponse, LivroCreate, LivroResponse, LivroDetalheResponse, ReservaCreate, ReservaResponse, LocalizacaoCreate, LocalizacaoResponse, ExemplarCreate, ExemplarResponse, FavoritoCreate, FavoritoResponse
from app.models import Usuario, Livro, Reserva, Localizacao, Exemplar, Favorito
from datetime import datetime, timezone

app = FastAPI(title="Biblioteca Cuca API")

raw_origins=os.getenv("CORS_ORIGINS", "").strip()

if raw_origins:
    allow_origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]
else:
    allow_origins = ["http://localhost:5173", "http://127.0.0.1:5173"]

app.add_middleware(CORSMiddleware, allow_origins=allow_origins, allow_credentials=True, allow_methods=["*"], allow_headers=["*"])


@app.get("/")
def root():
    return {"status": "ok", "mensagem": "API da Biblioteca Cuca funcionando!"}


@app.post("/usuarios", response_model=UsuarioResponse, status_code=status.HTTP_201_CREATED)
def criar_usuario(payload: UsuarioCreate, db: Session = Depends(get_db)):
    usuario_existente = (
        db.query(Usuario).filter(Usuario.email == payload.email).first()
    )
    if usuario_existente:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Usuário com este email já existe."
        )

    novo_usuario = Usuario(nome=payload.nome, email=payload.email)
    db.add(novo_usuario)
    db.commit()
    db.refresh(novo_usuario)
    return novo_usuario


@app.get("/usuarios", response_model=list[UsuarioResponse])
def listar_usuarios(db: Session = Depends(get_db)):
    return db.query(Usuario).all()


@app.post("/livros", response_model=LivroResponse, status_code=status.HTTP_201_CREATED)
def criar_livro(payload: LivroCreate, db: Session = Depends(get_db)):
    if payload.isbn is not None:
        isbn_existente = (
            db.query(Livro).filter(Livro.isbn == payload.isbn).first()
        )
        if isbn_existente:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Livro com este ISBN já existe."
            )

    qtd_disponivel = (
        payload.quantidade_total
        if payload.quantidade_disponivel is None
        else payload.quantidade_disponivel
    )

    novo_livro = Livro(
        titulo=payload.titulo,
        autor=payload.autor,
        isbn=payload.isbn,
        categoria=payload.categoria,
        idioma=payload.idioma,
        numero_chamada=payload.numero_chamada,
        descricao_fisica=payload.descricao_fisica,
        resumo=payload.resumo,
        quantidade_total=payload.quantidade_total,
        quantidade_disponivel=qtd_disponivel,
    )

    db.add(novo_livro)
    db.commit()
    db.refresh(novo_livro)
    return novo_livro


@app.get("/livros", response_model=list[LivroResponse])
def listar_livros(
    titulo: str | None = None,
    autor: str | None = None,
    categoria: str | None = None,
    db: Session = Depends(get_db)
    ):
    query = db.query(Livro)

    if titulo and titulo.strip():
        query = query.filter(
            Livro.titulo.ilike(f"%{titulo.strip()}%")
        )

    if autor and autor.strip():
        query = query.filter(
            Livro.autor.ilike(f"%{autor.strip()}%")
        )

    if categoria and categoria.strip():
        query = query.filter(
            Livro.categoria.ilike(f"%{categoria.strip()}%")
        )

    return query.all()


@app.post("/reservas", response_model=ReservaResponse, status_code=status.HTTP_201_CREATED)
def criar_reserva(payload: ReservaCreate, db: Session = Depends(get_db)):
    usuario = (
        db.query(Usuario).filter(Usuario.id == payload.usuario_id).first()
    )

    exemplar = (
        db.query(Exemplar).filter(Exemplar.id == payload.exemplar_id).first()
    )

    if not usuario or not exemplar:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Usuário ou Exemplar inexistentes"
        )

    if exemplar.situacao != "DISPONIVEL": 
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Exemplar indisponível para reserva"
        )

    exemplar.situacao =  "EMPRESTADO"

    nova_reserva = Reserva(usuario_id=payload.usuario_id, exemplar_id=payload.exemplar_id, status="ATIVA")
    

    db.add(nova_reserva)
    db.commit()
    db.refresh(nova_reserva)
    db.refresh(exemplar)
    return nova_reserva

@app.get("/reservas", response_model=list[ReservaResponse])
def listar_reservas(db: Session = Depends(get_db)):
    return db.query(Reserva).all()


@app.post("/localizacoes", response_model=LocalizacaoResponse, status_code=status.HTTP_201_CREATED)
def criar_localizacao (payload: LocalizacaoCreate, db: Session = Depends(get_db)):
    localizacao = (
        db.query(Localizacao).filter(Localizacao.nome == payload.nome).first()
    )

    if localizacao:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Localização já existente"
        )

    nova_localizacao = Localizacao(nome=payload.nome)

    db.add(nova_localizacao)
    db.commit()
    db.refresh(nova_localizacao)
    return nova_localizacao


@app.get ("/localizacoes", response_model=list[LocalizacaoResponse])
def listar_localizacoes(db: Session = Depends(get_db)):
    return db.query(Localizacao).all()


@app.post("/exemplares", response_model=ExemplarResponse, status_code=status.HTTP_201_CREATED)
def criar_exemplar (payload: ExemplarCreate, db: Session = Depends(get_db)):

    livro = (
        db.query(Livro).filter(Livro.id == payload.livro_id).first()
    )

    localizacao = (
            db.query(Localizacao).filter(Localizacao.id == payload.localizacao_id).first()
        )

    if not livro or not localizacao:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Localização ou livro inexistentes"
        )

    numero_tombo = (
        db.query(Exemplar).filter(Exemplar.numero_tombo == payload.numero_tombo).first()
    )

    if numero_tombo:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Numero tombo já encontrado"
        )

    novo_exemplar = Exemplar(livro_id=payload.livro_id, localizacao_id=payload.localizacao_id, numero_tombo=payload.numero_tombo, ano=payload.ano, situacao=payload.situacao)

    db.add(novo_exemplar)
    db.commit()
    db.refresh(novo_exemplar)
    return novo_exemplar


@app.get ("/exemplares", response_model=list[ExemplarResponse])
def listar_exemplares(db: Session = Depends(get_db)):
    return db.query(Exemplar).all()

@app.get("/livros/{livro_id}/exemplares", response_model=list[ExemplarResponse])
def listar_exemplares_por_livro(
    livro_id: int,
    localizacao_id: int | None = None,
    db: Session = Depends(get_db),
    ):
    livro = (
        db.query(Livro).filter(Livro.id == livro_id).first()
    )

    if not livro: 
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Livro não encontrado."
        )

    exemplar = (
        db.query(Exemplar).filter(Exemplar.livro_id == livro_id)
    )

    if localizacao_id is not None:
        exemplar = exemplar.filter(Exemplar.localizacao_id == localizacao_id)

    return exemplar.all()


@app.post("/favoritos", response_model=FavoritoResponse, status_code=status.HTTP_201_CREATED)
def criar_favoritos (payload: FavoritoCreate, db: Session = Depends(get_db)):
    livro = (
        db.query(Livro).filter(Livro.id == payload.livro_id).first()
    )

    usuario = (
        db.query(Usuario).filter(Usuario.id == payload.usuario_id).first()

    )

    if not usuario or not livro:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Usuário ou Livro inexistentes"
    )

    favorito = (
        db.query(Favorito).filter(Favorito.usuario_id == payload.usuario_id, Favorito.livro_id == payload.livro_id).first()
    )

    if favorito:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail = "Erro no Favorito"
        )

    novo_favorito = Favorito(livro_id = payload.livro_id, usuario_id = payload.usuario_id)

    
    db.add(novo_favorito)
    db.commit()
    db.refresh(novo_favorito)
    return novo_favorito

@app.get("/usuarios/{usuario_id}/favoritos", response_model=list[FavoritoResponse])
def listar_favoritos_por_usuarios(
    usuario_id: int,
    db: Session = Depends(get_db),
    ):
    usuario = (
        db.query(Usuario).filter(Usuario.id == usuario_id).first()
    )

    if not usuario: 
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Usuario não encontrado."
        )

    favorito = (
        db.query(Favorito).filter(Favorito.usuario_id == usuario_id)
    )


    return favorito.all()


@app.delete("/favoritos/{favorito_id}", status_code=status.HTTP_204_NO_CONTENT)
def deletar_favoritos(
    favorito_id: int,
    db: Session = Depends(get_db),
    ):

    favorito = (
        db.query(Favorito).filter(Favorito.id == favorito_id).first()
    )

    if not favorito: 
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Favorito não encontrado."
        )

    db.delete(favorito)
    db.commit()

@app.post("/reservas/{reserva_id}/cancelar", response_model=ReservaResponse, status_code=status.HTTP_200_OK)
def cancelar_reserva(
    reserva_id: int,
    db: Session = Depends(get_db),
    ):

    reserva = (
        db.query(Reserva).filter(Reserva.id == reserva_id).first()
    )

    if not reserva: 
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reserva não encontrada."
        )

    if reserva.status != "ATIVA":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Não se pode alterar status"
        )

    reserva.status = "CANCELADA"

    exemplar = (
            db.query(Exemplar).filter(Exemplar.id == reserva.exemplar_id).first()
        )

    if not exemplar: 
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Exemplar não encontrada."
            )

    exemplar.situacao = "DISPONIVEL"

    db.commit()
    db.refresh(reserva)
    return reserva


@app.post("/reservas/{reserva_id}/devolver", response_model=ReservaResponse, status_code=status.HTTP_200_OK)
def devolver_reserva(
    reserva_id: int,
    db: Session = Depends(get_db),
    ):

    reserva = (
        db.query(Reserva).filter(Reserva.id == reserva_id).first()
    )

    if not reserva: 
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reserva não encontrada."
        )

    if reserva.status != "ATIVA":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Não se pode alterar status"
        )

    reserva.status = "DEVOLVIDA"
    reserva.data_devolucao = datetime.now(timezone.utc)

    exemplar = (
            db.query(Exemplar).filter(Exemplar.id == reserva.exemplar_id).first()
        )

    if not exemplar: 
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Exemplar não encontrada."
            )

    exemplar.situacao = "DISPONIVEL"

    db.commit()
    db.refresh(reserva)
    return reserva


@app.get("/livros/{livro_id}", response_model=LivroDetalheResponse)
def listar_livro_por_id(
    livro_id: int,
    db: Session = Depends(get_db)
    ):

    livro = (
        db.query(Livro)
        .options(selectinload(Livro.exemplares).joinedload(Exemplar.localizacao))
        .filter(Livro.id == livro_id)
        .first()
    )

    if not livro: 
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Livro não encontrado."
                )

    return livro


