jest.mock('@slack/bolt', () => ({
    App: jest.fn().mockImplementation(() => ({
        message: jest.fn(),
        start: jest.fn(),
    })),
}));
jest.mock('googleapis', () => ({ google: {} }));
jest.mock('google-auth-library', () => ({ JWT: jest.fn() }));
jest.mock('@slack/bolt', () => ({
    App: jest.fn().mockImplementation(() => ({
        message: jest.fn(),
        start: jest.fn(),
    })),
}));
import { startSlackBot } from './slack';
describe('startSlackBot', () => {
    it('deve ser uma função', () => {
        expect(typeof startSlackBot).toBe('function');
    });
});
//# sourceMappingURL=slack.test.js.map