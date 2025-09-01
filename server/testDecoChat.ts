import dotenv from 'dotenv';
dotenv.config();

async function testDecoChat(question: string) {
  const url = process.env.DECO_CHAT_API_URL || 'https://api.deco.cx/chat';
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (process.env.DECO_CHAT_TOKEN) {
    headers['Authorization'] = `Bearer ${process.env.DECO_CHAT_TOKEN}`;
  }
  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({ message: question })
  });
  const text = await res.text();
  console.log('Status:', res.status);
  console.log('Resposta bruta:', text);
  try {
    const data = JSON.parse(text);
    console.log('Resposta JSON:', data);
  } catch (err) {
    console.error('Não foi possível converter para JSON:', err);
  }
}

// Altere a pergunta abaixo para testar
const pergunta = 'Olá, qual o horário de atendimento?';
testDecoChat(pergunta);
