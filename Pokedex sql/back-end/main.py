from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import mysql.connector

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def conectar():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="otavio2005",
        database="pokedex"
    )

class Pokemon(BaseModel):
    nome: str
    numero: int
    tipo: str
    rota: str

@app.post("/pokemons")
def cadastrar_pokemon(pokemon: Pokemon):
    conexao = conectar()
    cursor = conexao.cursor()

    sql = """
        INSERT INTO pokemon(nome, numero, tipo, rota)
        VALUES (%s, %s, %s, %s)
    """

    valores = (
        pokemon.nome,
        pokemon.numero,
        pokemon.tipo,
        pokemon.rota
    )

    cursor.execute(sql, valores)

    conexao.commit()

    cursor.close()
    conexao.close()

    return {"mensagem": "Pokémon cadastrado com sucesso!"}

@app.get("/pokemons")
def listar_pokemons():
    conexao = conectar()

    cursor = conexao.cursor(dictionary=True)

    cursor.execute("""
        SELECT id, nome, numero, tipo, rota
        FROM pokemon
        ORDER BY numero
    """)

    pokemons = cursor.fetchall()

    cursor.close()
    conexao.close()

    return pokemons

@app.delete("/pokemons/{id}")
def deletar_pokemon(id: int):

    conexao = conectar()
    cursor = conexao.cursor()

    sql = "DELETE FROM pokemon WHERE id = %s"

    cursor.execute(sql, (id,))

    conexao.commit()

    cursor.close()
    conexao.close()

    return {"mensagem": "Pokémon deletado com sucesso!"}