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
async function getDecoChatAnswer(question) {
    try {
        const response = await fetch('https://api.deco.cx/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // 'Authorization': `Bearer ${process.env.DECO_CHAT_TOKEN}` // se necessário
            },
            body: JSON.stringify({
                message: question
            })
        });
        if (!response.ok)
            return null;
        const data = await response.json();
        return data.answer || null;
    }
    catch {
        return null;
    }
}
export async function getAnswer(question) {
    // Tenta buscar resposta na deco.chat
    const decoAnswer = await getDecoChatAnswer(question);
    if (decoAnswer)
        return decoAnswer;
    // Busca simples por palavra-chave na base local
    for (const key of Object.keys(knowledge)) {
        if (question.toLowerCase().includes(key)) {
            return knowledge[key];
        }
    }
    return "Desculpe, não encontrei uma resposta para sua dúvida. Por favor, consulte o RH.";
}
// Para integração real, conecte aqui sua base oficial ou API deco.chat
//# sourceMappingURL=knowledgeBase.js.map