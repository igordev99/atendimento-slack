jest.mock('@deco/workers-runtime/client', () => ({ createClient: jest.fn(() => ({})) }));
import { client } from './rpc';
describe('client', () => {
    it('deve ser um objeto', () => {
        expect(typeof client).toBe('object');
    });
});
//# sourceMappingURL=rpc.test.js.map