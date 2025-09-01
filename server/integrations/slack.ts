// Integração básica com Slack usando Bolt
import dotenv from 'dotenv';
dotenv.config();
console.log('SLACK_SIGNING_SECRET (slack.ts):', process.env.SLACK_SIGNING_SECRET);
import pkg from '@slack/bolt';
const { App } = pkg;
import { getAnswer } from './knowledgeBase';
import { registerAttendance } from './googleSheets';

// Inicialize o app do Slack com tokens do ambiente
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
});

// Escuta mensagens privadas (DMs)
app.message(async ({ message, say }) => {
  // Verifica se é DM e se existe texto
  if (message.channel_type === 'im' && 'text' in message) {
    const pergunta = (message as any).text;
    let resposta = '';
    let erro = null;
    try {
      resposta = await getAnswer(pergunta);
      await say(resposta);
    } catch (e) {
      erro = e;
      resposta = 'Desculpe, ocorreu um erro ao buscar a resposta.';
      await say(resposta);
    }
    // Registro no Google Sheets
    try {
      await registerAttendance({
        nome: (message as any).user || 'Desconhecido',
        pergunta,
        resposta,
        status: erro ? 'erro' : 'respondido'
      });
      console.log(`[LOG] Atendimento registrado:`, { pergunta, resposta, erro });
    } catch (e) {
      console.error(`[ERRO] Falha ao registrar atendimento no Google Sheets:`, e);
    }
  }
});

// Função para iniciar o bot
export async function startSlackBot() {
  console.log('Iniciando bot...');
  await app.start(process.env.SLACK_PORT || 3000);
  console.log('Slack bot rodando!');
}
