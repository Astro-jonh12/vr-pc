# VR PC 1.0.0

Transmissão da tela do computador para celular com visualização VR Box SBS via WebRTC em rede local.

## Instalação

Instale Node.js 18 ou superior. No terminal:

```sh
git clone https://github.com/Astro-jonh12/vr-pc.git
cd vr-pc
npm install
npm test
npm start
```

## Uso

1. No computador, abra http://localhost:8080 no Chrome ou Edge.
2. Escolha transmissor, qualidade e áudio. Clique em selecionar tela e criar sala. Selecione a tela inteira no diálogo e autorize a captura.
3. No celular conectado à mesma rede Wi-Fi, abra o endereço Celular exibido no terminal (por exemplo http://192.168.1.10:8080).
4. Escolha receptor, informe o código de 12 caracteres e conecte. Aguarde o vídeo.
5. Ajuste zoom, separação e formato; toque em Abrir VR Box e gire o celular horizontalmente se necessário.
6. Encerre a sessão pelo botão Encerrar no PC ou pelo controle de compartilhamento do navegador.

## Modos de imagem

- Tela comum duplicada: a mesma imagem plana é exibida para ambos os olhos; não cria profundidade real.
- Fonte SBS 3D: separa as duas metades de uma fonte que já possui imagens distintas por olho.

## Rede e segurança

A sinalização usa WebSocket e um código aleatório de 48 bits; mídia usa WebRTC com criptografia DTLS-SRTP. O servidor HTTP local não criptografa a sinalização, portanto use somente rede confiável. Não exponha a porta na internet. Não há conta persistente, gravação ou servidor TURN. Permita a porta TCP 8080 na rede privada se o firewall bloquear; desative isolamento de clientes no Wi-Fi se apropriado. O compartilhamento de tela sempre exige autorização manual do navegador. O receptor não controla o computador.

## Limitações

Aplicativo web local, não APK/EXE. Áudio do sistema, tela cheia, bloqueio de orientação e wake lock dependem do navegador e do contexto seguro. A captura exige localhost ou HTTPS. A qualidade e a latência dependem do hardware e da rede. Não há rastreamento de cabeça, correção óptica de lentes ou conversão de profundidade 2D para 3D. O modo LAN não requer servidor externo, mas redes com isolamento ou bloqueios WebRTC podem impedir a conexão. Validação real em PC e celular ainda necessária.

## Arquivos

- server.js: servidor HTTP e sinalização de salas.
- public/app.js: captura, WebRTC, receptor e renderização SBS.
- public/index.html e public/style.css: interface.
- package.json: dependências e comandos.
