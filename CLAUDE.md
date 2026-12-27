# CLAUDE.md

Las reglas de este proyecto están en [`AGENTS.md`](AGENTS.md) y las comunes a todos los repos en
`dotfiles/AGENTS.md`. No las repitas aquí.

Esto es solo lo específico de Claude Code:

- Antes de dar por terminado un cambio en el sitio, corre `npm run build` y revisa que el `.html`
  generado quedó en el commit. El build es idempotente: si vuelve a correr sin cambios, no debe
  aparecer nada nuevo en `git status` salvo finales de línea.
- En Windows el build deja finales de línea LF y git avisa que los cambiará a CRLF. Es ruido, no
  un cambio: compruébalo con `git diff --numstat` antes de tocar nada.
- `node dev-server.js` levanta el sitio en el puerto 3000 y emula la función de pago. Es lo que
  hay que usar para revisar una página, no abrir el `.html` con `file://`.
