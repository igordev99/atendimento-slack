// Endpoint para receber eventos do Slack e responder ao desafio
export default async function slackEvents(req) {
    if (req.method === "POST") {
        const body = await req.json();
        // Log completo do evento recebido
        console.log("Evento recebido do Slack:", JSON.stringify(body, null, 2));
        // Responde ao desafio do Slack
        if (body.type === "url_verification" && body.challenge) {
            return new Response(body.challenge, {
                headers: { "Content-Type": "text/plain" },
            });
        }
        // Processa eventos de mensagem
        if (body.type === "event_callback" &&
            body.event &&
            body.event.type === "message") {
            // Log para debug
            console.log("Mensagem recebida do Slack:", body.event);
            // Responde automaticamente na DM
            if (body.event.channel_type === "im" && body.event.text) {
                const SLACK_BOT_TOKEN = process.env.SLACK_BOT_TOKEN;
                const replyText = "Olá! Recebemos sua mensagem: " + body.event.text;
                await fetch("https://slack.com/api/chat.postMessage", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${SLACK_BOT_TOKEN}`,
                    },
                    body: JSON.stringify({
                        channel: body.event.channel,
                        text: replyText,
                    }),
                });
            }
            return new Response("OK");
        }
        // Outros eventos
        return new Response("OK");
    }
    return new Response("Method Not Allowed", { status: 405 });
}
//# sourceMappingURL=slack-events.js.map