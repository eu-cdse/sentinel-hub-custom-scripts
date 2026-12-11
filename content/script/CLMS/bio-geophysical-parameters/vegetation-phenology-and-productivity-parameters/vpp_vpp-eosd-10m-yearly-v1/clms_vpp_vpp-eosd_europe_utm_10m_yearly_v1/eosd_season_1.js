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
        mosaicking: "ORBIT",
    };
}

function extractShortYearFromTimestamp(timestamp) {
    const date = new Date(timestamp);
    return String(date.getUTCFullYear()).slice(-2);
}

function parseValue(value, shortYear) {
    if (value < 1) {
        return value;
    }
    const yy = String(value).slice(0, 2);
    const doy = String(value).slice(2);
    if (yy == shortYear) {
        return parseInt("1" + doy);
    }
    return parseInt("2" + doy);
}

function evaluatePixel(samples, scenes) {
    if (samples.length === 0) {
        return {
            default: [NaN, NaN, NaN, NaN],
            index: [NaN],
            browserStats: [NaN],
            dataMask: [NaN],
        };
    }
    const originalValue = samples[0].SEASON1;
    const val = originalValue * factor + offset;
    const dataMask = samples[0].dataMask;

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

    const selectedYear = extractShortYearFromTimestamp(scenes[0].date);
    const parsedVal = parseValue(val, selectedYear);
    const imgVals = getColor(parsedVal);
    return {
        default: imgVals.concat(dataMask * 255),
        index: [val],
        browserStats: [val],
        dataMask: [dataMask],
    };
}

const ColorBar = [
    [1031, [64, 0, 255]],
    [1059, [191, 0, 255]],
    [1090, [255, 0, 191]],
    [1120, [255, 0, 64]],
    [1151, [255, 100, 0]],
    [1181, [255, 191, 0]],
    [1212, [191, 255, 0]],
    [1243, [64, 255, 0]],
    [1273, [0, 220, 64]],
    [1304, [0, 255, 191]],
    [1334, [0, 191, 255]],
    [1365, [0, 120, 255]],
    [2031, [159, 128, 255]],
    [2059, [223, 128, 255]],
    [2090, [255, 128, 223]],
    [2120, [255, 128, 159]],
    [2151, [255, 176, 127]],
    [2181, [255, 223, 128]],
    [2212, [223, 255, 128]],
    [2243, [159, 255, 128]],
    [2273, [109, 220, 141]],
    [2304, [128, 255, 223]],
    [2334, [128, 223, 255]],
    [2365, [127, 189, 255]],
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
