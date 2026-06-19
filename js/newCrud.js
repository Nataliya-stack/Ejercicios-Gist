// CREATE: Добавление нового Gist в переданный массив данных
const crearGist = (lista, idInterno, usuario, idGithub, lenguaje, descripcion) => {
  const existe = lista.some(g => g.idInterno === Number(idInterno));
  if (existe) return false; // Валидация: ID должен быть уникальным

  const nuevoGist = new Gist(idInterno, usuario, idGithub, lenguaje, descripcion);
  lista.push(nuevoGist);
  return nuevoGist;
};

// READ: Поиск объекта по ID в переданном массиве
const buscarGistPorId = (lista, idInterno) => 
  lista.find(g => g.idInterno === Number(idInterno)) || null;

// UPDATE: Обновление свойств объекта в переданном массиве
const actualizarGist = (lista, idInterno, nuevosDatos) => {
  const gist = buscarGistPorId(lista, idInterno);
  if (!gist) return false;

  Object.assign(gist, nuevosDatos);
  if (nuevosDatos.idInterno) gist.idInterno = Number(nuevosDatos.idInterno);
  return true;
};

// DELETE: Удаление объекта из массива. Возвращает новый отфильтрованный массив
const eliminarGist = (lista, idInterno) => 
  lista.filter(g => g.idInterno !== Number(idInterno));

