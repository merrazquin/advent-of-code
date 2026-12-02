'use strict'

// Setup
const preProcessing = input => input.split('')

// Part 1
// ======
const mappings = {
    r: {
        o: 1,
        y: 2,
        g: 3,
        b: 4,
        v: 5,
        r: 6
    },
    o: {
        y: 1,
        g: 2,
        b: 3,
        v: 4,
        r: 5,
        o: 6
    },
    y: {
        g: 1,
        b: 2,
        v: 3,
        r: 4,
        o: 5,
        y: 6,
    },
    g: {
        b: 1,
        v: 2,
        r: 3,
        o: 4,
        y: 5,
        g: 6,
    },
    b: {
        v: 1,
        r: 2,
        o: 3,
        y: 4,
        g: 5,
        b: 6,
    },
    v: {
        r: 1,
        o: 2,
        y: 3,
        g: 4,
        b: 5,
        v: 6,
    }
};

const part1 = (input, override = null) => {
    const instructions = override ?? preProcessing(input);
    let currLetter = 'r';
    return instructions.reduce((acc, instruction) => {
        acc += mappings[currLetter][instruction];
        currLetter = instruction;
        return acc;
    }, 0)
}

// Part 2
// ======
const part2 = input => {
    const instructions = preProcessing(input);
    return part1(input, instructions.sort((a, b) => mappings['r'][b] - mappings['r'][a]))
}

module.exports = { part1, part2 }
