//VERSION=3
const factor = 1;
const offset = 0;
function setup() {
    return {
        input: ["SEASON1", "dataMask"],
        output: [
            { id: "default", bands: 4, sampleType: "UINT8" },
            { id: "index", bands: 1, sampleType: "FLOAT32" },
            { id: "browserStats", bands: 1, sampleType: "FLOAT32" },
            { id: "dataMask", bands: 1 },
        ],
    };
}

function parseValue(value) {
    if (value < 1) {
        return value;
    }
    return String(value).slice(2);
}

function evaluatePixel(sample) {
    const originalValue = sample.SEASON1;
    const val = originalValue * factor + offset;
    const dataMask = sample.dataMask;

    const EXCLUDED_VALUES = [];
    const isExcluded =
        dataMask === 0 || EXCLUDED_VALUES.includes(originalValue);

    if (isExcluded) {
        return {
            default: [0, 0, 0, 0],
            index: [NaN],
            browserStats: [val],
            dataMask: [dataMask],
        };
    }

    const doy = parseValue(val);
    const imgVals = getColor(doy);
    return {
        default: imgVals.concat(dataMask * 255),
        index: [val],
        browserStats: [val],
        dataMask: [dataMask],
    };
}

const ColorBar = [
    [31, [64, 0, 255]],
    [59, [191, 0, 255]],
    [90, [255, 0, 191]],
    [120, [255, 0, 64]],
    [151, [255, 100, 0]],
    [181, [255, 191, 0]],
    [212, [191, 255, 0]],
    [243, [64, 255, 0]],
    [273, [0, 220, 64]],
    [304, [0, 255, 191]],
    [334, [0, 191, 255]],
    [365, [0, 120, 255]],
];
function getColor(value) {
    const closestEntry = ColorBar.reduce((prev, curr) => {
        return Math.abs(curr[0] - value) < Math.abs(prev[0] - value)
            ? curr
            : prev;
    });

    const [_, color] = closestEntry;
    return [color[0], color[1], color[2]];
}
