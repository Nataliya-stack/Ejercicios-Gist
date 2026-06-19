let snippets = [];

const formulario = document.getElementById('formulario-gist');
const listaContenedor = document.getElementById('lista-snippets');
const contadorSnippets = document.getElementById('contador-snippets');
const estadoVacio = document.getElementById('estado-vacio');

const inputId = document.getElementById('input-id-interno');
const inputUsuario = document.getElementById('input-usuario');
const inputIdGithub = document.getElementById('input-id-github');
const inputLenguaje = document.getElementById('input-lenguaje');
const inputDescripcion = document.getElementById('input-descripcion');

const htmlCardTemplate = (gist) => `
  <div class="flex items-start justify-between">
    <div>
      <div class="flex items-center gap-2 flex-wrap">
        <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-indigo-600 text-white uppercase tracking-wider">
          ${gist.lenguaje}
        </span>
        <h3 class="text-base font-bold text-indigo-900">Gist #${gist.idInterno}</h3>
      </div>
      <p class="text-xs text-indigo-500 mt-1">Usuario: <span class="font-semibold text-indigo-700">@${gist.usuario}</span></p>
    </div>
    <button onclick="controladorEliminar(${gist.idInterno})" 
      class="inline-flex items-center px-2.5 py-1.5 border border-transparent rounded-lg text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors">
      Eliminar
    </button>
  </div>

  <div class="text-sm text-indigo-950/80 border-l-2 border-indigo-400 bg-indigo-50/30 p-3 rounded-r-lg">
    ${gist.descripcion}
  </div>

  <div class="space-y-2 text-xs">
    <div>
      <span class="block text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Enlace Público</span>
      <a href="${gist.obtenerEnlace()}" target="_blank" class="text-indigo-600 hover:text-indigo-800 hover:underline break-all font-mono">
        ${gist.obtenerEnlace()}
      </a>
    </div>
    <div>
      <span class="block text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Código Embed (Github)</span>
      <code class="block bg-indigo-50/50 p-2 rounded border border-indigo-100 text-indigo-900 font-mono select-all break-all">
        ${gist.obtenerScriptEmbed().replace(/</g, '&lt;').replace(/>/g, '&gt;')}
      </code>
    </div>
  </div>

  <div>
    <span class="block text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-1">Resultado de método toString()</span>
    <pre class="bg-indigo-950 text-indigo-200 p-3 rounded-lg font-mono text-[11px] leading-relaxed whitespace-pre-wrap overflow-x-auto border border-indigo-900">${gist.toString()}</pre>
  </div>
`;

const renderizarPantalla = () => {
  listaContenedor.innerHTML = '';
  contadorSnippets.innerText = `${snippets.length} ${snippets.length === 1 ? 'snippet' : 'snippets'}`;

  if (snippets.length === 0) {
    listaContenedor.appendChild(estadoVacio);
    return;
  }

  snippets.forEach(gist => {
    const card = document.createElement('div');
    card.className = 'bg-white p-5 rounded-xl shadow-sm border border-indigo-100 hover:border-indigo-200 hover:shadow-md transition-all space-y-4';
    card.innerHTML = htmlCardTemplate(gist);
    listaContenedor.appendChild(card);
  });
};

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const id = Number(inputId.value);
  const datos = {
    usuario: inputUsuario.value,
    idGithub: inputIdGithub.value,
    lenguaje: inputLenguaje.value,
    descripcion: inputDescripcion.value
  };

  const gistExistente = buscarGistPorId(snippets, id);

  if (gistExistente) {
    actualizarGist(snippets, id, datos);
  } else {
    const creado = crearGist(snippets, id, datos.usuario, datos.idGithub, datos.lenguaje, datos.descripcion);
    if (!creado) {
      alert('Error al crear el Gist. ID Duplicado.');
      return;
    }
  }

  formulario.reset();
  renderizarPantalla();
});

window.controladorEliminar = (idInterno) => {
  snippets = eliminarGist(snippets, idInterno);
  renderizarPantalla();
};

renderizarPantalla();
