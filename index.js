const btnListaUsuario = document.getElementById('btn-lista-usuario');

btnListaUsuario.addEventListener("click", async () => {

    const resposta = await fetch("http://localhost:3000");

    const usuarios = await resposta.json();

    const lista = document.getElementById("listaUsuarios");

    usuarios.forEach(usuario => {

        const item = document.createElement("li");

        item.textContent = `${usuario.nome}\n ${usuario.idade}`;

        lista.appendChild(item);
    });

});


