const form = document.getElementById("formPokemon");

const mensagem = document.getElementById("mensagem");

const listaPokemons = document.getElementById("listaPokemons");

const API_URL = "http://127.0.0.1:8000/pokemons";

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const pokemon = {
        nome: document.getElementById("nome").value,
        numero: parseInt(document.getElementById("numero").value),
        tipo: document.getElementById("tipo").value,
        rota: document.getElementById("rota").value
    };

    try {

        const resposta = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(pokemon)

        });

        const dados = await resposta.json();

        mensagem.textContent = dados.mensagem;
        mensagem.style.color = "green";

        form.reset();

        carregarPokemons();

    } catch (erro) {

        mensagem.textContent = "Erro ao cadastrar Pokémon";
        mensagem.style.color = "red";

        console.error(erro);

    }

});

async function carregarPokemons() {

    try {

        const resposta = await fetch(API_URL);

        const pokemons = await resposta.json();

        listaPokemons.innerHTML = "";

        pokemons.forEach(pokemon => {

            const linha = `
    <tr>
        <td>${pokemon.numero}</td>
        <td>${pokemon.nome}</td>
        <td>${pokemon.tipo}</td>
        <td>${pokemon.rota}</td>

        <td>
            <button onclick="deletarPokemon(${pokemon.id})" class="btn-delete">
                X
            </button>
        </td>
    </tr>
`;

            listaPokemons.innerHTML += linha;

        });

    } catch (erro) {

        console.error("Erro ao carregar pokémons:", erro);

    }

}

carregarPokemons();
async function deletarPokemon(id) {

    try {

        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        carregarPokemons();

    } catch (erro) {

        console.error("Erro ao deletar:", erro);

    }

}