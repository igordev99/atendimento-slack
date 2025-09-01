import { cn } from './utils';
describe('cn', () => {
    it('deve mesclar classes corretamente', () => {
        expect(cn('a', 'b')).toContain('a');
        expect(cn('a', 'b')).toContain('b');
    });
});
//# sourceMappingURL=utils.test.js.map