import { byte, word, dword } from "../../src/index.ts";

// Valid positions
byte.get(byte(1), 7);
word.get(word(1), 15);
dword.get(dword(1), 31);

// @ts-expect-error Byte positions end at 7.
byte.get(byte(1), 8);

// @ts-expect-error Negative positions aren't allowed.
byte.get(byte(1), -1);

// @ts-expect-error Word positions end at 15.
word.get(word(1), 16);

// @ts-expect-error Dword positions end at 31.
dword.get(dword(1), 32);