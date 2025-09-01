import dotenv from 'dotenv';
dotenv.config();
console.log('SLACK_SIGNING_SECRET:', process.env.SLACK_SIGNING_SECRET);
import { startSlackBot } from './integrations/slack.ts';
export { startSlackBot };
// Para execução direta
if (import.meta.url === process.argv[1] || import.meta.url === `file://${process.argv[1]}`) {
    startSlackBot();
}
//# sourceMappingURL=startSlackBot.js.map