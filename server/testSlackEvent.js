// Teste local para simular evento do Slack
import slackEvents from "./routes/slack-events.ts";
const mockEvent = {
    type: "event_callback",
    event: {
        type: "message",
        channel_type: "im",
        channel: "D1234567890",
        text: "Teste local",
        user: "U1234567890"
    }
};
async function testSlackEvent() {
    const req = new Request("http://localhost/slack/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mockEvent)
    });
    const res = await slackEvents(req);
    const text = await res.text();
    console.log("Resposta do endpoint:", text);
}
testSlackEvent();
//# sourceMappingURL=testSlackEvent.js.map