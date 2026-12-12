from pydantic import BaseModel, EmailStr, ConfigDict, Field, model_validator
from datetime import datetime
from typing import Literal 


class UsuarioCreate(BaseModel):
    nome: str = Field(..., min_length=2, max_length=150)
    email: EmailStr = Field(..., max_length=255)


class UsuarioResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    nome: str
    email: EmailStr
    data_cadastro: datetime



class LivroCreate(BaseModel):
    titulo: str = Field(..., max_length=200)
    autor: str = Field(..., max_length=150)
    isbn: str | None = Field(default=None, max_length=13)
    categoria: str = Field(..., min_length=1, max_length=100)
    idioma: str = Field(default="Português", min_length=2, max_length=50)
    numero_chamada: str = Field(default="", max_length=80)
    descricao_fisica: str = Field(default="", max_length=255)
    resumo: str = Field(default="", max_length=2000)
    quantidade_disponivel: int | None = Field(default=None, ge=0)
    quantidade_total: int = Field(..., ge=0)

    @model_validator(mode="after")
    def validar_quantidades(self) -> "LivroCreate":
        if self.quantidade_disponivel is None:
            self.quantidade_disponivel = self.quantidade_total
        elif self.quantidade_disponivel > self.quantidade_total:
            raise ValueError("A quantidade disponível não pode ser maior que a quantidade total.")
        return self


class LivroResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    titulo: str
    autor: str
    isbn: str | None
    categoria: str
    idioma: str
    numero_chamada: str
    descricao_fisica: str
    resumo: str
    quantidade_disponivel: int
    quantidade_total: int
    data_cadastro: datetime


class ReservaCreate(BaseModel):
    usuario_id: int = Field(..., gt=0)
    exemplar_id: int = Field(..., gt=0)


class ReservaResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    usuario_id: int
    exemplar_id: int
    status: str
    data_reserva: datetime
    data_devolucao: datetime | None

class LocalizacaoCreate(BaseModel):
    nome: str = Field(..., min_length=2, max_length=150)

class LocalizacaoResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    nome: str


class ExemplarCreate(BaseModel):
    livro_id: int = Field(..., gt=0)
    localizacao_id: int = Field(..., gt=0)
    numero_tombo: str = Field(..., min_length=2, max_length=30)
    ano: int | None = Field(default=None, ge=1000, le=2100)
    situacao: Literal["DISPONIVEL", "EMPRESTADO", "INDISPONIVEL"] = Field(default="DISPONIVEL")

class ExemplarResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    livro_id: int
    localizacao_id: int
    numero_tombo: str
    ano: int | None
    situacao: Literal["DISPONIVEL", "EMPRESTADO", "INDISPONIVEL"]


class ExemplarDetalheResponse(ExemplarResponse):
    localizacao: LocalizacaoResponse


class LivroDetalheResponse(LivroResponse):
    exemplares: list[ExemplarDetalheResponse]

class FavoritoCreate(BaseModel):
    usuario_id: int = Field(..., gt=0)
    livro_id: int = Field(..., gt=0)

class FavoritoResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int 
    usuario_id: int
    livro_id: int
    data_criacao: datetime