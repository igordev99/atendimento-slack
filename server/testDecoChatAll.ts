import dotenv from 'dotenv';
dotenv.config();

const url = process.env.DECO_CHAT_API_URL || 'https://api.deco.cx/chat';
const pergunta = 'Olá, qual o horário de atendimento?';

async function testGET() {
  try {
    const res = await fetch(url);
    const text = await res.text();
    console.log('GET Status:', res.status);
    console.log('GET Resposta:', text);
  } catch (err) {
    console.error('GET Erro:', err);
  }
}

async function testPOSTMessage() {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: pergunta })
    });
    const text = await res.text();
    console.log('POST {message} Status:', res.status);
    console.log('POST {message} Resposta:', text);
  } catch (err) {
    console.error('POST {message} Erro:', err);
  }
}

async function testPOSTText() {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: pergunta })
    });
    const text = await res.text();
    console.log('POST {text} Status:', res.status);
    console.log('POST {text} Resposta:', text);
  } catch (err) {
    console.error('POST {text} Erro:', err);
  }
}

async function testPOSTNoBody() {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    const text = await res.text();
    console.log('POST (no body) Status:', res.status);
    console.log('POST (no body) Resposta:', text);
  } catch (err) {
    console.error('POST (no body) Erro:', err);
  }
}

async function runAll() {
  await testGET();
  await testPOSTMessage();
  await testPOSTText();
  await testPOSTNoBody();
}

runAll();
