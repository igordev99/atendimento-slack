import { getAnswer } from './knowledgeBase';
describe('getAnswer', () => {
    it('deve retornar uma resposta para uma pergunta simples', async () => {
        const resposta = await getAnswer('Qual o horário de atendimento?');
        expect(typeof resposta).toBe('string');
        expect(resposta.length).toBeGreaterThan(0);
    });
});
//# sourceMappingURL=knowledgeBase.test.js.map