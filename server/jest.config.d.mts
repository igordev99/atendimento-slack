declare namespace _default {
    let preset: string;
    let testEnvironment: string;
    let extensionsToTreatAsEsm: string[];
    let transform: {};
    let moduleNameMapper: {
        "^(.{1,2}/.*).js$": string;
    };
    let globals: {
        'ts-jest': {
            useESM: boolean;
        };
    };
}
export default _default;
//# sourceMappingURL=jest.config.d.mts.map