//VERSION=3
const factor = 0.0001;
const offset = 0;
function setup() {
    return {
        input: ["SEASON2", "dataMask"],
        output: [
            { id: "default", bands: 4, sampleType: "UINT8" },
            { id: "index", bands: 1, sampleType: "FLOAT32" },
            { id: "browserStats", bands: 1, sampleType: "FLOAT32" },
            { id: "dataMask", bands: 1 },
        ],
    };
}

function evaluatePixel(samples) {
    const originalValue = samples.SEASON2;
    const val = originalValue * factor + offset;
    const dataMask = samples.dataMask;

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

    const imgVals = visualizer.process(val);
    return {
        default: imgVals.concat(dataMask * 255),
        index: [val],
        browserStats: [val],
        dataMask: [dataMask],
    };
}

const ColorBar = [
    [0, [68, 1, 84]],
    [0.005, [65, 67, 135]],
    [0.01, [42, 120, 142]],
    [0.02, [35, 168, 132]],
    [0.03, [122, 209, 81]],
    [0.045, [253, 231, 37]],
    [0.5, [253, 231, 37]],
];
const visualizer = new ColorRampVisualizer(ColorBar);
