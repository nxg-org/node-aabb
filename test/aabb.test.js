const assert = require("assert")
const { Vec3 } = require("vec3")
const { AABB } = require("../lib")

const box = new AABB(0, 0, 0, 1, 1, 1)

assert.deepStrictEqual(box.toArray(), [0, 0, 0, 1, 1, 1])
assert(box.clone().equals(box))
assert(box.intersects(new AABB(0.5, 0.5, 0.5, 2, 2, 2)))
assert(!box.intersects(new AABB(1, 1, 1, 2, 2, 2)))
assert(box.collides(new AABB(1, 1, 1, 2, 2, 2)))
assert(box.containsCoords(0.5, 0.5, 0.5))
assert(!box.containsCoords(2, 0.5, 0.5))

const expanded = box.clone().expand(1, 2, 3)
assert.deepStrictEqual(expanded.toArray(), [-1, -2, -3, 2, 3, 4])

const moved = box.move(new Vec3(1, 2, 3))
assert.deepStrictEqual(moved.toArray(), [1, 2, 3, 2, 3, 4])

const rayHit = box.intersectsRay(new Vec3(-1, 0.5, 0.5), new Vec3(1, 0, 0))
assert(rayHit)
assert(rayHit.equals(new Vec3(0, 0.5, 0.5)))

const segmentMiss = box.intersectsSegment(new Vec3(-2, 0.5, 0.5), new Vec3(-1, 0.5, 0.5))
assert.strictEqual(segmentMiss, null)

assert(box.getCenter().equals(new Vec3(0.5, 0.5, 0.5)))

console.log("AABB tests passed")
