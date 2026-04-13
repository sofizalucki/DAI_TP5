function buscarPorNombre(nombre) {
    const nombrePokemon = document.getElementById('nombre').value.toLowerCase();
    const contenedor = document.getElementById('resultado');
    contenedor.innerHTML = "Cargando...";
    fetch(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon}/`)
        .then(response => {
            if (!response.ok) throw new Error('Pokémon no encontrado');
            return response.json();
        })
    }