import QRCode from 'qrcode';

export default function gerarPix(valor, txid) {
  const chave = process.env.PIX_CHAVE;
  const nome = process.env.PIX_NOME || 'Vendedor';
  const cidade = process.env.PIX_CIDADE || 'Cidade';

  const payload = `00020126360014BR.GOV.BCB.PIX0114${chave}520400005303986540${valor.toFixed(2)}5802BR5913${nome}6009${cidade}62070503${txid}6304`;

  return {
    qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(payload)}`,
    copiaECola: payload
  };
}
