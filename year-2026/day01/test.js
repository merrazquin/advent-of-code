const assert = require('assert')
const { part1, part2 } = require('./script')

const data = 
`57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`

describe('Day 1: Dusty Shed', () => {
    describe('Part One', () => {
        it('should find the 3 most common IDs', () => {
            assert.strictEqual(part1(data), 186276)
        })
    })

    describe('Part Two', () => {
        it('should find the 3 least common IDs', () => {
            assert.strictEqual(part2(data), 193050)
        })
    })
})

