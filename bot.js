import 'dotenv/config';
import { Client, GatewayIntentBits, SlashCommandBuilder, REST, Routes } from 'discord.js';
import gerarPix from './pix/staticPix.js';
import catalog from './catalog.json' assert { type: 'json' };

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

const commands = [
  new SlashCommandBuilder().setName('menu').setDescription('Lista produtos'),
  new SlashCommandBuilder().setName('comprar').setDescription('Comprar um produto').addStringOption(opt => opt.setName('sku').setDescription('Código do produto').setRequired(true)),
  new SlashCommandBuilder().setName('paguei').setDescription('Confirmar pagamento manual')
].map(cmd => cmd.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
(async () => {
  try {
    await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), { body: commands });
    console.log('✅ Comandos registrados');
  } catch (err) {
    console.error(err);
  }
})();

client.on('ready', () => {
  console.log(`🤖 Logado como ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isCommand()) return;

  if (interaction.commandName === 'menu') {
    const lista = catalog.map(p => `**${p.sku}** - ${p.nome} - R$ ${p.preco}`).join('\n');
    await interaction.reply(`📋 *Catálogo:*\n${lista}`);
  }

  if (interaction.commandName === 'comprar') {
    const sku = interaction.options.getString('sku');
    const produto = catalog.find(p => p.sku === sku);
    if (!produto) return interaction.reply('❌ Produto não encontrado.');

    const { qrCode, copiaECola } = gerarPix(produto.preco, `Pedido-${Date.now()}`);
    await interaction.reply(`🛒 Você escolheu: **${produto.nome}**\n💵 Valor: R$ ${produto.preco}\n\n📷 QR Code:\n${qrCode}\n\n📋 Copia e Cola:\n\`${copiaECola}\``);
  }

  if (interaction.commandName === 'paguei') {
    await interaction.reply('✅ Pagamento enviado para análise. Obrigado!');
  }
});

client.login(process.env.DISCORD_TOKEN);
