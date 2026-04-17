function buscarPorNombre(nombre) {
    const nombrePokemon = document.getElementById('nombre').value;
    const contenedor = document.getElementById('resultado');
    contenedor.innerHTML = "Cargando...";
    fetch(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon}/`)
        .then(response => {
            if (!response.ok) throw new Error('Pokémon no encontrado');
            return response.json();
        })
        .then(data => {
            const infoPokemon = {
                nombre: data.name.toUpperCase(),
                imagen: data.sprites.front_default,
                tipos: data.types.map(t => t.type.name).join(', '),
                peso: `${data.weight / 10} kg`, 
                altura: `${data.height / 10} m`
            };
            const template = `
                <div class="pokemon-card">
                    <h2>${infoPokemon.nombre}</h2>
                    <img src="${infoPokemon.imagen}" alt="${infoPokemon.nombre}">
                    <p><strong>Tipos:</strong> ${infoPokemon.tipos}</p>
                    <p><strong>Peso:</strong> ${infoPokemon.peso}</p>
                    <p><strong>Altura:</strong> ${infoPokemon.altura}</p>
                </div>
            `;
            contenedor.innerHTML = template;
            return infoPokemon;
        })
        .catch(error => {
            console.error('Error:', error);
            contenedor.innerHTML = `<p>Error: ${error.message}</p>`;
        });
    }