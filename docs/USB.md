# USB / rede direta
1. Instale Node.js 18+ no Windows e baixe o repositório.
2. Execute npm install e npm start.
3. Conecte cabo de dados e ative Ancoragem USB no Android. Execute ipconfig no Windows e identifique o IPv4 do adaptador USB/RNDIS. Se necessário reinicie o servidor para listar os endereços.
4. No PC abra http://localhost:8080/?transport=usb no Chrome/Edge. No celular abra http://IP-DO-ADAPTADOR:8080/?transport=usb. Autorize firewall apenas em rede confiável.
5. Capture o monitor, digite o código no receptor e abra VR Box.
6. Para testar a rota, desligue Wi-Fi no celular e desconecte outras interfaces de rede do PC se possível. A ancoragem pode exigir dados móveis conforme o aparelho. Não desative a interface USB. O modo USB usa ICE host sem STUN/TURN; o navegador não permite obrigar uma interface física específica. Compare os IPs exibidos com ipconfig; IPs podem estar ocultos. RTT não é latência de vídeo.
O servidor local não precisa de internet após instalação. O site Cloudflare também oferece modo direto, mas precisa de internet para sinalização. O servidor legado usa código de sala, sem aprovação explícita; use apenas em rede confiável. Perfis 20/30/45 Mbps são limites solicitados, não garantias. USB nativo não implementado.