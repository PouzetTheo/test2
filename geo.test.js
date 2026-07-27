const calculateDistance = require("./geo");

describe("calculateDistance", () => {
    test("retourne 0 pour deux points identiques", () => {
        expect(
            calculateDistance(
                [48.8566, 2.3522],
                [48.8566, 2.3522]
            )
        ).toBe(0);
    });

    test("calcule la distance entre Paris et Londres", () => {
        expect(
            calculateDistance(
                [48.8566, 2.3522],
                [51.5074, -0.1278]
            )
        ).toBeCloseTo(343556, 0);
    });

    test("lance une erreur si start ou end ne sont pas des tableaux", () => {
        expect(() => {
            calculateDistance(
                "Paris",
                [51.5074, -0.1278]
            );
        }).toThrow();

        expect(() => {
            calculateDistance(
                [48.8566, 2.3522],
                "Londres"
            );
        }).toThrow();
    });

    test("lance une erreur si les valeurs ne sont pas des nombres", () => {
        expect(() => {
            calculateDistance(
                ["48.8566", 2.3522],
                [51.5074, -0.1278]
            );
        }).toThrow();

        expect(() => {
            calculateDistance(
                [48.8566, 2.3522],
                [true, -0.1278]
            );
        }).toThrow();
    });
});