# VR PC

Aplicativo web de transmissão de tela para VR Box via WebRTC, hospedado na Cloudflare.

## Deploy
Conecte este repositório a um Cloudflare Worker, branch main, diretório raiz /, build vazio, deploy `npx wrangler deploy`. O wrangler.jsonc configura assets e Durable Objects SQLite. Não publique como site exclusivamente estático.

## Uso
Abra a URL HTTPS publicada no Chrome ou Edge do PC, entre como transmissor, selecione qualidade e autorize a captura da tela inteira. Abra a mesma URL no celular, entre como receptor, informe o código e toque em Abrir VR Box após receber o vídeo.

## Limitações
STUN auxilia conexões diretas; sem TURN, algumas redes diferentes não conectarão. A mídia é transmitida via WebRTC, não pelo Worker. A sinalização usa WSS. Código aleatório de 48 bits, sem cadastro persistente. O modo SBS duplica a imagem 2D ou separa uma fonte SBS nativa; não gera profundidade real. Áudio, fullscreen, orientação e wake lock dependem do navegador. Sem head tracking ou correção óptica. Testes reais e deploy ainda necessários. O plano gratuito tem limites de uso. O servidor Node legado permite teste LAN com npm install e npm start.
