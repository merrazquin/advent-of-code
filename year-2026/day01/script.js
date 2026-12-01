'use strict'

// Setup
const preProcessing = input => input.trim().split('\n').reduce((acc, currVal, _index, arr) => {
    acc[currVal] = arr.filter(val => val == currVal).length;
    return acc
}, {})

// Part 1
// ======

const part1 = input => {
    const allData = preProcessing(input);
    return [...Object.entries(allData)].sort(([_a, a], [_b, b]) => b - a).slice(0, 3).reduce((acc, val) => acc * parseInt(val[0]), 1);
}

// Part 2
// ======

const part2 = input => {
    const allData = preProcessing(input);
    return [...Object.entries(allData)].sort(([_a, a], [_b, b]) => a - b).slice(0, 3).reduce((acc, val) => acc * parseInt(val[0]), 1);
}

module.exports = { part1, part2 }
