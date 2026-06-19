// Класс, описывающий структуру одного объекта Gist
class Gist {
  constructor(idInterno, usuario, idGithub, lenguaje, descripcion) {
    this.idInterno = Number(idInterno);
    this.usuario = usuario;
    this.idGithub = idGithub;
    this.lenguaje = lenguaje;
    this.descripcion = descripcion;
  }

  // Стрелочный метод для генерации ссылки
  obtenerEnlace = () => `https://github.com{this.usuario}/${this.idGithub}`;

  // Стрелочный метод для генерации скрипта вставки
  obtenerScriptEmbed = () => `<script src="https://github.com{this.usuario}/${this.idGithub}.js"></script>`;

  // Переопределение метода toString с испанскими тегами
  toString = () => {
    return `Gist ID: ${this.idInterno}
- Usuario: ${this.usuario}
- GitHub ID: ${this.idGithub}
- Lenguaje: ${this.lenguaje}
- Descripción: ${this.descripcion}
- Enlace: ${this.obtenerEnlace()}
- Script Embed: ${this.obtenerScriptEmbed()}`;
  };
}

