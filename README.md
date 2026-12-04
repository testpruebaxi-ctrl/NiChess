# NiChess · 二乃チェス

Ajedrez online con emparejamiento aleatorio. Un servidor Node.js (Express + Socket.IO) sirve la página y empareja jugadores con el mismo tiempo de partida.

## Subirlo a GitHub
1. En github.com, crea un repositorio nuevo (por ejemplo `nichess`), público o privado.
2. Descomprime este zip. Entra al repositorio, pulsa **Add file → Upload files** y arrastra **el contenido** de la carpeta (`server.js`, `package.json`, `package-lock.json`, `render.yaml`, `.gitignore`, `README.md` y la carpeta `public`).
3. Pulsa **Commit changes**.

## Publicarlo en Render (plan gratuito)
1. Entra a render.com y crea una cuenta con tu GitHub.
2. **New → Blueprint**, elige tu repositorio y confirma. (El archivo `render.yaml` ya trae toda la configuración.)
   - Alternativa manual: **New → Web Service**, Build Command `npm install`, Start Command `npm start`, plan **Free**.
3. Espera a que termine el despliegue. Render te dará una dirección tipo `https://nichess-xxxx.onrender.com`.
4. Comparte esa dirección: cualquiera puede jugar sin cuenta.

## Cosas que debes saber
- En el plan gratuito, el servicio se duerme tras 15 minutos sin tráfico y tarda alrededor de un minuto en despertar con la primera visita.
- Render puede reiniciar el servicio en cualquier momento, lo que cortaría las partidas en curso.
- El emparejamiento junta a dos jugadores que buscan el mismo tiempo al mismo tiempo. Si estás solo, verás «Buscando rival». Para probarlo, abre dos pestañas.
- Probar en tu computador: `npm install`, `npm start` y abre http://localhost:3000
