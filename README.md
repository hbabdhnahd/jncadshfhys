# 🤖 Discord Vendinha Bot

Bot de vendas automáticas para Discord com Pix e catálogo integrado.

## 🚀 Rodando no Discloud
1. Compacte esta pasta em `.zip` (sem `node_modules`).
2. Envie o zip para o Discloud.
3. Configure variáveis de ambiente no painel:
   - `DISCORD_TOKEN`
   - `CLIENT_ID`
   - `PIX_CHAVE`
   - `PIX_NOME`
   - `PIX_CIDADE`
4. Inicie o bot.

## 📋 Comandos
- `/menu` → Lista produtos
- `/comprar <sku>` → Mostra QR Code e copia e cola Pix
- `/paguei` → Confirma pagamento manual
