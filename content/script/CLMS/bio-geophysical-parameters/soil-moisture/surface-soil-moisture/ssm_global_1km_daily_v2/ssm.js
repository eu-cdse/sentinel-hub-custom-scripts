//VERSION=3
const factor = 0.5;
const offset = 0;
function setup() {
    return {
        input: ["SSM", "dataMask"],
        output: [
            { id: "default", bands: 4, sampleType: "UINT8" },
            { id: "index", bands: 1, sampleType: "FLOAT32" },
            { id: "browserStats", bands: 1, sampleType: "FLOAT32" },
            { id: "dataMask", bands: 1 },
        ],
    };
}

function evaluatePixel(samples) {
    const originalValue = samples.SSM;
    const val = originalValue * factor + offset;
    const dataMask = samples.dataMask;

    const EXCLUDED_VALUES = [201, 241, 242, 243, 251, 252, 255];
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
    [0, [148, 80, 23]],
    [10, [172, 118, 47]],
    [20, [196, 156, 71]],
    [30, [220, 194, 96]],
    [40, [245, 233, 121]],
    [50, [183, 209, 173]],
    [60, [121, 185, 225]],
    [70, [97, 152, 203]],
    [80, [74, 120, 182]],
    [90, [50, 87, 160]],
    [100, [27, 55, 139]],
];
const visualizer = new ColorRampVisualizer(ColorBar);
