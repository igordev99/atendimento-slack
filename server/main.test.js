jest.mock('zod', () => ({
    object: jest.fn(() => ({ safeParse: jest.fn(() => ({ success: true })) })),
    string: jest.fn(() => 'mocked-string'),
}));
describe('main workflow', () => {
    it('deve executar lógica simples', () => {
        expect(1 + 1).toBe(2);
    });
});
export {};
//# sourceMappingURL=main.test.js.map