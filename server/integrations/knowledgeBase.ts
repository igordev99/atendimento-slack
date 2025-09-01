// Integração com base de conhecimento oficial
// Aqui você irá buscar respostas na base da empresa

// Exemplo de integração com base de conhecimento
// Aqui você pode conectar um banco de dados, arquivo, API ou usar deco.chat

// Exemplo simples usando um objeto local
const knowledge = {
  "política de férias": "A política de férias da empresa permite até 30 dias por ano, conforme CLT.",
  "dress code": "O dress code é casual, exceto em reuniões com clientes."
};

// Exemplo de integração com deco.chat
async function getDecoChatAnswer(question: string): Promise<string | null> {
  try {
    console.log('[deco.chat] Pergunta recebida:', question);
    const response = await fetch(process.env.DECO_CHAT_API_URL || 'https://api.deco.cx/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.DECO_CHAT_TOKEN ? { 'Authorization': `Bearer ${process.env.DECO_CHAT_TOKEN}` } : {})
      },
      body: JSON.stringify({
        message: question
      })
    });
    const data = await response.json();
    console.log('[deco.chat] Resposta recebida:', data);
    if (!response.ok) {
      console.error('[deco.chat] Erro na resposta:', response.status, data);
      return null;
    }
    return data.answer || null;
  } catch (err) {
    console.error('[deco.chat] Erro ao consultar:', err);
    return null;
  }
}

export async function getAnswer(question: string): Promise<string> {
  console.log('[getAnswer] Pergunta recebida:', question);
  const decoAnswer = await getDecoChatAnswer(question);
  if (decoAnswer) {
    console.log('[getAnswer] Resposta da deco.chat:', decoAnswer);
    return decoAnswer;
  }
  // Busca simples por palavra-chave na base local
  for (const key of Object.keys(knowledge)) {
    if (question.toLowerCase().includes(key)) {
      return (knowledge as Record<string, string>)[key];
    }
  }
  return "Desculpe, não encontrei uma resposta para sua dúvida. Por favor, consulte o RH.";
}

// Para integração real, conecte aqui sua base oficial ou API deco.chat
