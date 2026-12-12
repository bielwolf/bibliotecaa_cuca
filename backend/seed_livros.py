from sqlalchemy import func, inspect, text

from app.database import Base, SessionLocal, engine
from app.models import Exemplar, Favorito, Livro, Localizacao, Reserva


LIVROS = (
    {
        "titulo": "A Hipótese do Amor",
        "autor": "Hazelwood, Ali",
        "isbn": None,
        "categoria": "Romance",
        "idioma": "Português",
        "numero_chamada": "813.6 HAZ",
        "descricao_fisica": "1 volume (368 p.) ; 23 cm.",
        "resumo": "Olive Smith aceita fingir um relacionamento com Adam Carlsen, um professor exigente. O acordo complica-se quando a encenação passa a interferir na vida acadêmica e nos sentimentos dos dois.",
        "codigo_tombo": "AHIP",
        "quantidade_total": 3,
        "quantidade_disponivel": 2,
    },
    {
        "titulo": "A Menina do Outro Lado - Volume 1",
        "autor": "Nagabe",
        "isbn": "9788594541512",
        "categoria": "Quadrinhos",
        "idioma": "Português",
        "numero_chamada": "741.5 NAG",
        "descricao_fisica": "1 volume (192 p.) : il. ; 21 cm.",
        "resumo": "Uma menina humana vive sob a proteção de uma criatura misteriosa em um mundo dividido entre humanos e seres sobrenaturais. O vínculo entre os dois desafia o medo e as regras que os separam.",
        "codigo_tombo": "MLOD",
        "quantidade_total": 2,
        "quantidade_disponivel": 1,
    },
    {
        "titulo": "O Herói Perdido",
        "autor": "Riordan, Rick",
        "isbn": "9788580570083",
        "categoria": "Fantasia",
        "idioma": "Português",
        "numero_chamada": "813.6 RIO",
        "descricao_fisica": "1 volume (440 p.) ; 23 cm.",
        "resumo": "Jason desperta sem memória e, ao lado de Piper e Leo, chega ao Acampamento Meio-Sangue. Os três semideuses recebem uma missão ligada à deusa Hera e a uma antiga profecia.",
        "codigo_tombo": "HERO",
        "quantidade_total": 4,
        "quantidade_disponivel": 3,
    },
    {
        "titulo": "Os Dois Morrem no Final",
        "autor": "Silvera, Adam",
        "isbn": "9786555603026",
        "categoria": "Ficção",
        "idioma": "Português",
        "numero_chamada": "813.6 SIL",
        "descricao_fisica": "1 volume (416 p.) ; 23 cm.",
        "resumo": "Mateo e Rufus recebem a notícia de que morrerão naquele dia. Sem se conhecerem, os dois se encontram pelo aplicativo Último Amigo e decidem viver juntos as horas que lhes restam.",
        "codigo_tombo": "ODMF",
        "quantidade_total": 3,
        "quantidade_disponivel": 0,
    },
    {
        "titulo": "A Pirâmide Vermelha",
        "autor": "Riordan, Rick",
        "isbn": "9788580570236",
        "categoria": "Fantasia",
        "idioma": "Português",
        "numero_chamada": "813.6 RIO",
        "descricao_fisica": "1 volume (448 p.) ; 23 cm.",
        "resumo": "Carter e Sadie Kane descobrem que os deuses do Egito existem e que sua família está ligada a eles. Para impedir que Set destrua o mundo, os irmãos precisam dominar a magia egípcia.",
        "codigo_tombo": "PIRA",
        "quantidade_total": 2,
        "quantidade_disponivel": 2,
    },
    {
        "titulo": "Coraline",
        "autor": "Gaiman, Neil",
        "isbn": "9788551006757",
        "categoria": "Fantasia",
        "idioma": "Português",
        "numero_chamada": "823.914 GAI",
        "descricao_fisica": "1 volume (160 p.) : il. ; 21 cm.",
        "resumo": "Ao explorar a nova casa, Coraline encontra uma porta para uma versão aparentemente melhor de sua família. A Outra Mãe, porém, quer mantê-la presa, e Coraline precisa encontrar coragem para voltar.",
        "codigo_tombo": "CORA",
        "quantidade_total": 3,
        "quantidade_disponivel": 1,
    },
    {
        "titulo": "1984",
        "autor": "Orwell, George",
        "isbn": "9788535914849",
        "categoria": "Distopia",
        "idioma": "Português",
        "numero_chamada": "823.912 ORW",
        "descricao_fisica": "1 volume (416 p.) ; 21 cm.",
        "resumo": "Winston Smith vive em uma sociedade totalitária que vigia os cidadãos e controla a informação. Ao questionar o regime e iniciar uma relação proibida, ele enfrenta o poder do Grande Irmão.",
        "codigo_tombo": "1984",
        "quantidade_total": 5,
        "quantidade_disponivel": 4,
    },
    {
        "titulo": "Admirável Mundo Novo",
        "autor": "Aldous Huxley",
        "isbn": "9788525056009",
        "categoria": "Distopia",
        "idioma": "Português",
        "numero_chamada": "823.912 HUX",
        "descricao_fisica": "1 volume (312 p.) ; 21 cm.",
        "resumo": "Em uma sociedade organizada por condicionamento, consumo e estabilidade, Bernard Marx sente-se deslocado. A chegada de John, criado fora desse sistema, expõe as contradições daquele mundo.",
        "codigo_tombo": "AMN",
        "quantidade_total": 3,
        "quantidade_disponivel": 2,
    },
    {
        "titulo": "Quarto de Despejo",
        "autor": "Jesus, Carolina Maria de",
        "isbn": "9788508171279",
        "categoria": "Literatura Brasileira",
        "idioma": "Português",
        "numero_chamada": "869.93 JES",
        "descricao_fisica": "1 volume (200 p.) ; 21 cm.",
        "resumo": "Em forma de diário, Carolina Maria de Jesus registra o cotidiano de uma mulher negra e catadora de papel na favela do Canindé, em São Paulo, e relata a luta diária contra a fome e a pobreza.",
        "codigo_tombo": "QD",
        "quantidade_total": 4,
        "quantidade_disponivel": 3,
    },
    {
        "titulo": "Capitães da Areia",
        "autor": "Amado, Jorge",
        "isbn": "9788535914061",
        "categoria": "Literatura Brasileira",
        "idioma": "Português",
        "numero_chamada": "869.93 AMA",
        "descricao_fisica": "1 volume (280 p.) ; 21 cm.",
        "resumo": "Em Salvador, um grupo de meninos abandonados vive de pequenos furtos e enfrenta a violência e a exclusão. A narrativa acompanha seus afetos, conflitos e busca por liberdade.",
        "codigo_tombo": "CA",
        "quantidade_total": 3,
        "quantidade_disponivel": 2,
    },
    {
        "titulo": "O Pequeno Príncipe",
        "autor": "Saint-Exupéry, Antoine de",
        "isbn": "9788595081512",
        "categoria": "Infantojuvenil",
        "idioma": "Português",
        "numero_chamada": "843.912 SAI",
        "descricao_fisica": "1 volume (96 p.) : il. ; 20 cm.",
        "resumo": "Após uma pane no deserto, um piloto conhece um pequeno príncipe que veio de outro planeta. As viagens do menino revelam reflexões sobre amizade, cuidado e responsabilidade.",
        "codigo_tombo": "PP",
        "quantidade_total": 4,
        "quantidade_disponivel": 4,
    },
    {
        "titulo": "Hábitos Atômicos",
        "autor": "Clear, James",
        "isbn": "9788550807560",
        "categoria": "Desenvolvimento Pessoal",
        "idioma": "Português",
        "numero_chamada": "158.1 CLE",
        "descricao_fisica": "1 volume (320 p.) ; 23 cm.",
        "resumo": "James Clear apresenta estratégias para criar hábitos sustentáveis e abandonar padrões indesejados. O livro relaciona pequenas mudanças cotidianas a resultados acumulados ao longo do tempo.",
        "codigo_tombo": "HA",
        "quantidade_total": 2,
        "quantidade_disponivel": 1,
    },
)


UNIDADES = (
    "CUCA Barra",
    "CUCA Jangurussu",
    "CUCA Mondubim",
    "CUCA José Walter",
    "CUCA Pici",
)

PRATELEIRAS = {
    "Quadrinhos": "HQ",
    "Infantojuvenil": "INF",
    "Desenvolvimento Pessoal": "DES",
    "Literatura Brasileira": "BRA",
    "Romance": "ROM",
    "Fantasia": "FAN",
    "Distopia": "DIS",
}


def prepare_database() -> None:
    Base.metadata.create_all(bind=engine)
    column_definitions = {
        "idioma": "VARCHAR(50) NOT NULL DEFAULT 'Português'",
        "numero_chamada": "VARCHAR(80) NOT NULL DEFAULT ''",
        "descricao_fisica": "VARCHAR(255) NOT NULL DEFAULT ''",
        "resumo": "TEXT NOT NULL DEFAULT ''",
    }

    with engine.begin() as connection:
        existing_columns = {
            column["name"] for column in inspect(connection).get_columns("livros")
        }
        for column_name, definition in column_definitions.items():
            if column_name not in existing_columns:
                connection.execute(
                    text(f"ALTER TABLE livros ADD COLUMN {column_name} {definition}")
                )


def remove_test_books(db) -> int:
    removed = 0
    placeholders = (
        db.query(Livro)
        .filter(func.lower(func.trim(Livro.titulo)) == "string")
        .all()
    )
    for book in placeholders:
        exemplar_ids = [
            row[0]
            for row in db.query(Exemplar.id)
            .filter(Exemplar.livro_id == book.id)
            .all()
        ]
        has_reservations = bool(
            exemplar_ids
            and db.query(Reserva.id)
            .filter(Reserva.exemplar_id.in_(exemplar_ids))
            .first()
        )
        has_favorites = (
            db.query(Favorito.id).filter(Favorito.livro_id == book.id).first()
            is not None
        )
        if has_reservations or has_favorites:
            raise RuntimeError(
                "O livro de teste 'string' possui reservas ou favoritos vinculados "
                "e não pode ser removido automaticamente."
            )
        db.query(Exemplar).filter(Exemplar.livro_id == book.id).delete(
            synchronize_session=False
        )
        db.delete(book)
        removed += 1
    return removed


def seed_livros() -> tuple[int, int, int]:
    prepare_database()
    livros_inseridos = 0
    exemplares_inseridos = 0

    with SessionLocal.begin() as db:
        livros_de_teste_removidos = remove_test_books(db)

        for book_index, dados in enumerate(LIVROS):
            livro = None
            if dados["isbn"] is not None:
                livro = (
                    db.query(Livro)
                    .filter(Livro.isbn == dados["isbn"])
                    .first()
                )
            if livro is None:
                livro = (
                    db.query(Livro)
                    .filter(Livro.titulo == dados["titulo"])
                    .first()
                )

            valores_livro = {
                chave: valor for chave, valor in dados.items() if chave != "codigo_tombo"
            }
            if livro is None:
                livro = Livro(**valores_livro)
                db.add(livro)
                livros_inseridos += 1
            else:
                for chave, valor in valores_livro.items():
                    setattr(livro, chave, valor)
            db.flush()

            shelf_prefix = PRATELEIRAS.get(dados["categoria"], "LIT")
            for copy_index in range(dados["quantidade_total"]):
                numero_tombo = f"CUCA-{dados['codigo_tombo']}-{copy_index + 1:02d}"
                exemplar = (
                    db.query(Exemplar)
                    .filter(Exemplar.numero_tombo == numero_tombo)
                    .first()
                )
                if exemplar is not None:
                    if exemplar.livro_id != livro.id:
                        raise RuntimeError(
                            f"O tombo {numero_tombo} já pertence a outro livro."
                        )
                    continue

                unidade = UNIDADES[(book_index + copy_index) % len(UNIDADES)]
                nome_localizacao = (
                    f"{unidade} — Estante {shelf_prefix}-{copy_index + 1:02d}"
                )
                localizacao = (
                    db.query(Localizacao)
                    .filter(Localizacao.nome == nome_localizacao)
                    .first()
                )
                if localizacao is None:
                    localizacao = Localizacao(nome=nome_localizacao)
                    db.add(localizacao)
                    db.flush()

                situacao = (
                    "DISPONIVEL"
                    if copy_index < dados["quantidade_disponivel"]
                    else "EMPRESTADO"
                )
                db.add(
                    Exemplar(
                        livro_id=livro.id,
                        localizacao_id=localizacao.id,
                        numero_tombo=numero_tombo,
                        situacao=situacao,
                    )
                )
                exemplares_inseridos += 1

            db.flush()
            exemplares = (
                db.query(Exemplar).filter(Exemplar.livro_id == livro.id).all()
            )
            livro.quantidade_total = len(exemplares)
            livro.quantidade_disponivel = sum(
                exemplar.situacao == "DISPONIVEL" for exemplar in exemplares
            )

    return livros_inseridos, exemplares_inseridos, livros_de_teste_removidos


if __name__ == "__main__":
    livros, exemplares, removidos = seed_livros()
    print(f"Novos livros inseridos: {livros}")
    print(f"Novos exemplares cadastrados: {exemplares}")
    print(f"Livros de teste removidos: {removidos}")
