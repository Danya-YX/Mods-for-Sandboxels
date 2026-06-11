if (typeof elements !== 'undefined') {

    // 1. СЫРАЯ НЕФТЬ
    elements.mod_crude_oil = {
        color: { r: 26, g: 26, b: 26 },
        behavior: behaviors.LIQUID,
        category: "liquids",
        state: "liquid",
        density: 850,
        burnStart: 300,
        burn: 50,
        tempHigh: 350,
        stateHigh: "mod_oil_vapor"
    };

    // 2. НЕФТЯНОЙ ПАР
    elements.mod_oil_vapor = {
        color: { r: 85, g: 77, b: 77 },
        behavior: behaviors.GAS,
        category: "gases",
        state: "gas",
        density: 1,
        burnStart: 250,
        burn: 80,
        tempLow: 300,
        stateLow: "mod_mazut"
    };

    // 3. МАЗУТ
    elements.mod_mazut = {
        color: { r: 44, g: 30, b: 17 },
        behavior: behaviors.LIQUID,
        category: "liquids",
        state: "liquid",
        density: 920,
        burnStart: 400,
        burn: 40,
        viscosity: 50,
        reactions: {
            "mod_zeolite": {
                tempMin: 250,
                elem1: "mod_gasoline",
                elem2: "mod_zeolite"
            }
        }
    };

    // 4. ОЧИЩЕННЫЙ БЕНЗИН
    elements.mod_gasoline = {
        color: { r: 230, g: 198, b: 135 },
        behavior: behaviors.LIQUID,
        category: "liquids",
        state: "liquid",
        density: 720,
        burnStart: 60,
        burn: 95,
        burnInto: "smoke",
        reactions: {
            "fire": { elem1: "explosion", elem2: "fire" },
            "flash": { elem1: "explosion", elem2: null }
        }
    };

    // 5. ЦЕОЛИТ
    elements.mod_zeolite = {
        color: { r: 191, g: 163, b: 138 },
        behavior: behaviors.POWDER,
        category: "powders",
        state: "solid",
        density: 1200
    };
}
