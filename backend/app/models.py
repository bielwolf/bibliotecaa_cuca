from datetime import datetime
from sqlalchemy import CheckConstraint, UniqueConstraint, DateTime, ForeignKey, String, Text, func, text
from sqlalchemy.orm import mapped_column, Mapped, relationship
from app.database import Base

class Usuario(Base):
    __tablename__ = "usuarios"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    nome: Mapped[str] = mapped_column(String(150), nullable=False)
    email: Mapped[str] = mapped_column(String(255), nullable=False, unique=True)
    data_cadastro: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, server_default=func.now())

class Livro(Base):
    __tablename__  = "livros"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    titulo: Mapped[str] = mapped_column(String(200), nullable=False)
    autor: Mapped[str] = mapped_column(String(150), nullable=False)
    isbn: Mapped[str | None] = mapped_column(String(13), nullable=True, unique=True)
    categoria: Mapped[str] = mapped_column(String(100), nullable=False)
    idioma: Mapped[str] = mapped_column(String(50), nullable=False, server_default=text("'Português'"))
    numero_chamada: Mapped[str] = mapped_column(String(80), nullable=False, server_default=text("''"))
    descricao_fisica: Mapped[str] = mapped_column(String(255), nullable=False, server_default=text("''"))
    resumo: Mapped[str] = mapped_column(Text, nullable=False, server_default=text("''"))
    quantidade_disponivel: Mapped[int] = mapped_column(nullable=False)
    quantidade_total: Mapped[int] = mapped_column(nullable=False)
    data_cadastro: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, server_default=func.now())
    exemplares: Mapped[list["Exemplar"]] = relationship(
        back_populates="livro",
        order_by="Exemplar.numero_tombo",
    )

    __table_args__ = (
        CheckConstraint('quantidade_disponivel >= 0',
        name='chk_qtd_disp'),
        CheckConstraint('quantidade_total >= 0',
        name='chk_qtd_total'),
        CheckConstraint('quantidade_disponivel <= quantidade_total',
        name='chk_qtd_disp_total')
    )

class Reserva(Base):
    __tablename__ = "reservas"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    usuario_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id"), nullable=False)
    exemplar_id: Mapped[int] = mapped_column(ForeignKey("exemplares.id"), nullable=False)
    status: Mapped[str] = mapped_column(String(20), nullable=False, server_default="ATIVA")
    data_reserva: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, server_default=func.now())
    data_devolucao: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    __table_args__ = (
        CheckConstraint("status IN ('ATIVA', 'DEVOLVIDA', 'CANCELADA')", name='chk_status_validos'),
    )

class Localizacao(Base):
    __tablename__ = "localizacoes"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    nome: Mapped[str] = mapped_column(String(150), nullable=False)
    exemplares: Mapped[list["Exemplar"]] = relationship(back_populates="localizacao")


class Exemplar(Base):
    __tablename__ = "exemplares"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    livro_id: Mapped[int] = mapped_column(ForeignKey("livros.id"), nullable=False)
    localizacao_id: Mapped[int] = mapped_column(ForeignKey("localizacoes.id"), nullable=False)
    numero_tombo: Mapped[str] = mapped_column(String(30), nullable=False, unique=True)
    ano: Mapped[int | None] = mapped_column(nullable=True)
    situacao: Mapped[str] = mapped_column(String(20), nullable=False, server_default="DISPONIVEL")
    livro: Mapped["Livro"] = relationship(back_populates="exemplares")
    localizacao: Mapped["Localizacao"] = relationship(back_populates="exemplares")

    __table_args__ = (
        CheckConstraint("situacao IN ('DISPONIVEL', 'EMPRESTADO', 'INDISPONIVEL')", name='chk_situacao_validos'),
    )


class Favorito(Base):
    __tablename__ = "favoritos"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    usuario_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id"), nullable=False)
    livro_id: Mapped[int] = mapped_column(ForeignKey("livros.id"), nullable=False)
    data_criacao: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, server_default=func.now())

    __table_args__ = (
        UniqueConstraint("usuario_id", "livro_id", name="uq_usuario_livro_favorito"),
    )



