//VERSION=3
const factor = 0.1;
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
    [0, [115, 0, 0]],
    [20, [165, 115, 0]],
    [40, [255, 165, 0]],
    [60, [255, 190, 185]],
    [70, [255, 235, 185]],
    [80, [230, 255, 195]],
    [100, [160, 255, 110]],
    [140, [115, 165, 5]],
    [180, [20, 110, 140]],
    [300, [10, 45, 125]],
    [1100, [10, 45, 125]],
];
const visualizer = new ColorRampVisualizer(ColorBar);
