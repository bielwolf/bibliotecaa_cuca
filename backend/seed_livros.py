from sqlalchemy import or_

from app.database import SessionLocal
from app.models import Livro


LIVROS = (
    {
        "titulo": "A Hipótese do Amor",
        "autor": "Hazelwood, Ali",
        "isbn": "9786555652307",
        "categoria": "Romance",
        "quantidade_total": 3,
        "quantidade_disponivel": 2,
    },
    {
        "titulo": "A Menina do Outro Lado - Volume 1",
        "autor": "Nagabe",
        "isbn": "9788594541512",
        "categoria": "Quadrinhos",
        "quantidade_total": 2,
        "quantidade_disponivel": 1,
    },
    {
        "titulo": "O Herói Perdido",
        "autor": "Riordan, Rick",
        "isbn": "9788580570083",
        "categoria": "Fantasia",
        "quantidade_total": 4,
        "quantidade_disponivel": 3,
    },
    {
        "titulo": "Os Dois Morrem no Final",
        "autor": "Silvera, Adam",
        "isbn": "9786555601503",
        "categoria": "Ficção",
        "quantidade_total": 3,
        "quantidade_disponivel": 0,
    },
    {
        "titulo": "A Pirâmide Vermelha",
        "autor": "Riordan, Rick",
        "isbn": "9788580570236",
        "categoria": "Fantasia",
        "quantidade_total": 2,
        "quantidade_disponivel": 2,
    },
    {
        "titulo": "Coraline",
        "autor": "Gaiman, Neil",
        "isbn": "9788551006757",
        "categoria": "Fantasia",
        "quantidade_total": 3,
        "quantidade_disponivel": 1,
    },
    {
        "titulo": "1984",
        "autor": "Orwell, George",
        "isbn": "9788535914849",
        "categoria": "Distopia",
        "quantidade_total": 5,
        "quantidade_disponivel": 4,
    },
    {
        "titulo": "Admirável Mundo Novo",
        "autor": "Aldous Huxley",
        "isbn": "9788525056009",
        "categoria": "Distopia",
        "quantidade_total": 3,
        "quantidade_disponivel": 2,
    },
    {
        "titulo": "Quarto de Despejo",
        "autor": "Jesus, Carolina Maria de",
        "isbn": "9788508171279",
        "categoria": "Literatura Brasileira",
        "quantidade_total": 4,
        "quantidade_disponivel": 3,
    },
    {
        "titulo": "Capitães da Areia",
        "autor": "Amado, Jorge",
        "isbn": "9788535914061",
        "categoria": "Literatura Brasileira",
        "quantidade_total": 3,
        "quantidade_disponivel": 2,
    },
    {
        "titulo": "O Pequeno Príncipe",
        "autor": "Saint-Exupéry, Antoine de",
        "isbn": "9788595081512",
        "categoria": "Infantojuvenil",
        "quantidade_total": 4,
        "quantidade_disponivel": 4,
    },
    {
        "titulo": "Hábitos Atômicos",
        "autor": "Clear, James",
        "isbn": "9788550807560",
        "categoria": "Desenvolvimento Pessoal",
        "quantidade_total": 2,
        "quantidade_disponivel": 1,
    },
)


def seed_livros() -> int:
    titulos = [livro["titulo"] for livro in LIVROS]
    isbns = [livro["isbn"] for livro in LIVROS]
    inseridos = 0

    with SessionLocal.begin() as db:
        existentes = (
            db.query(Livro.titulo, Livro.isbn)
            .filter(or_(Livro.titulo.in_(titulos), Livro.isbn.in_(isbns)))
            .all()
        )
        titulos_existentes = {titulo for titulo, _ in existentes}
        isbns_existentes = {isbn for _, isbn in existentes if isbn is not None}

        for dados in LIVROS:
            if dados["titulo"] in titulos_existentes or dados["isbn"] in isbns_existentes:
                continue

            db.add(Livro(**dados))
            titulos_existentes.add(dados["titulo"])
            isbns_existentes.add(dados["isbn"])
            inseridos += 1

    return inseridos


if __name__ == "__main__":
    total_inseridos = seed_livros()
    print(f"Livros inseridos: {total_inseridos}")
    print("Para executar, ative a .venv e rode: python seed_livros.py")
