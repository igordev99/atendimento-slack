import { registerAttendance } from './googleSheets';
jest.mock('googleapis', () => ({ google: {} }));
jest.mock('google-auth-library', () => ({ JWT: jest.fn() }));
describe('registerAttendance', () => {
    it('deve ser uma função', () => {
        expect(typeof registerAttendance).toBe('function');
    });
});
//# sourceMappingURL=googleSheets.test.js.map