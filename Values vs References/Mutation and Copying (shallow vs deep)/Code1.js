/*
    Shallow copy
        A shallow copy makes a new top-level object or array, 
        but anything nested inside is still the same reference.
*/

const a = { n: 1, tags: ["x"] };

const b = { ...a };            // spread
const c = Object.assign({}, a);
const arr2 = [...[1, 2, 3]];   // arrays: spread, or .slice()

b.n = 2;            // a.n stays 1   (top level is independent)
b.tags.push("y");   // a.tags is now ["x","y"]  (nested is shared)

/*
    Deep copy
        A deep copy duplicates every level.
*/

const d = structuredClone(a);   // built-in deep copy
const e = JSON.parse(JSON.stringify(a));   // old trick

/*
    - structuredClone is the right default, but it may not exist in your React Native/Hermes 
      runtime, so test it before relying on it. It also can't clone functions.
    - JSON.parse(JSON.stringify(x)) is lossy. It drops undefined, functions and symbols, 
      turns Date into a string, turns NaN and Infinity into null, turns Map and Set into {}, 
      and throws on circular references.
    - Lodash's cloneDeep handles most of these cases.
*/