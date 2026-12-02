const assert = require('assert')
const { part1, part2 } = require('./script')

describe('Day 2: Fulminating Farmland', () => {
    describe('Part One', () => {
        it('should find the distance traveled by the robot', () => {
            assert.strictEqual(part1('obbvb'), 16)
            assert.strictEqual(part1('vbgyor'), 30)
            assert.strictEqual(part1('vvvvvv'), 35)
        })
    })

    describe('Part Two', () => {
        it('should find the correct instructions to have the robot travel the furthest', () => {
            assert.strictEqual(part2('rybryb'), 32)
            assert.strictEqual(part2('vrvbvg'), 33)
            assert.strictEqual(part2('groovyyoyo'), 55)
            assert.strictEqual(part2('roygbvroygbvroygbv'), 103)
        })
    })
})

