# Libslm (Life is boring so let's make) Binary

![Version](https://img.shields.io/github/package-json/v/libslm/binary?style=for-the-badge)
![License](https://img.shields.io/github/license/libslm/binary?style=for-the-badge)

## 📚 Index

- [Libslm (Life is boring so let's make) Binary](#libslm-life-is-boring-so-lets-make-binary)
  - [📚 Index](#-index)
  - [🧪 Introduction](#-introduction)
  - [✨ Features](#-features)
  - [🧱 Primitive Types](#-primitive-types)
  - [🛠️ Type Utilities](#-type-utilities)
    - [Binary<Width>](#binarywidth)
    - [BinaryIndex<Width>](#binaryindexwidth)
  - [🚀 Usage](#-usage)
    - [Creating Values](#creating-values)
    - [Bit Manipulation](#bit-manipulation)
    - [Bitwise Operations](#bitwise-operations)
    - [Bit Rotation](#bit-rotation)
    - [Signed and Unsigned Values](#signed-and-unsigned-values)
    - [Formatting](#formatting)
    - [Packing and Unpacking](#packing-and-unpacking)
    - [Byte Conversion and Endianness](#byte-conversion-and-endianness)
    - [Factory Capabilities](#factory-capabilities)
  - [🛣️ Roadmap](#-roadmap)
  - [📝 Notes](#-notes)

## 🧪 Introduction

Welcome to **Libslm Binary** — a TypeScript library for working with fixed-width binary values using JavaScript numbers.

The library provides type-specific factories for common binary widths, along with operations for manipulating bits, performing bitwise logic, interpreting signed values, formatting numbers, packing smaller values into larger ones, and converting between numbers and byte sequences.

The runtime representation remains a primitive number. TypeScript branded types distinguish values by width at compile time without introducing wrapper objects.

> ⚠️ **Experimental:** The API may change without notice. Use at your own risk.

> ℹ️ The core challenge in this library is that all binary values are, fundamentally, just numbers. So after performing arithmetic or bitwise operations, values tend to default back to raw numbers, losing their typed wrapper.

## ✨ Features

- **Fixed-width values** – Work with 1-, 4-, 8-, 16-, and 32-bit unsigned values.
- **Type-safe widths** – Distinguish binary widths using branded TypeScript types.
- **Bit manipulation** – Read, set, clear, and toggle individual bits.
- **Bitwise operations** – Perform AND, OR, XOR, and NOT operations within a fixed width.
- **Bit rotation** – Rotate bits left or right.
- **Signed interpretation** – Convert between unsigned values and signed two's-complement interpretations.
- **Binary and hexadecimal formatting** – Produce padded strings with optional prefixes.
- **Packing and unpacking** – Combine smaller values into larger values and extract them again.
- **Endianness support** – Convert byte-aligned values to and from big-endian or little-endian byte arrays.

## 🧱 Primitive Types

The library exposes five primitive binary types:

| Type       |   Width |  Unsigned range |
|:-----------|--------:|----------------:|
| **bit**    |   1 bit |             0-1 |
| **nibble** |  4 bits |            0-15 |
| **byte**   |  8 bits |           0-255 |
| **word**   | 16 bits |        0-65,535 |
| **dword**  | 32 bits | 0-4,294,967,295 |

Each type is available as both a TypeScript type and a value-level factory.

```ts
import { bit, nibble, byte, word, dword } from "@libslm/binary";

const flag: bit = bit(1);
const digit: nibble = nibble(0xA);
const character: byte = byte(0x41);
const instruction: word = word(0x1234);
const value: dword = dword(0xDEADBEEF);
```

The factory normalizes values to its width. For example, byte(0x141) produces 0x41.

Each factory exposes metadata:
```ts
console.info(byte.size);     // 8
console.info(byte.mask);     // 255
console.info(byte.signMask); // 128
```

- **size** – Width in bits.
- **mask** – Mask containing all valid bits set to 1.
- **signMask** – Mask identifying the most significant bit.

## 🛠️ Type Utilities

### Binary\<Width>

The generic branded type represents an unsigned binary value of a particular width.

```ts
import type { Binary } from "@libslm/binary";

type CustomByte = Binary<8>;
type CustomWord = Binary<16>;
```

The library also exports the named types Bit, Nibble, Byte, Word, and Dword.

### BinaryIndex\<Width>

BinaryIndex\<Width> represents the valid zero-based bit positions for a given width.

```ts
import type { BinaryIndex } from "@libslm/binary";

const position: BinaryIndex<8> = 7;

// Compile-time error: 8 is outside the range 0–7.
const invalidPosition: BinaryIndex<8> = 8;
```

## 🚀 Usage

### Creating Values

Call a factory to create a value normalized to its width.

```ts
import { byte, word, dword } from "@libslm/binary";

const a: byte = byte(300);
console.info(a); // 44 (0x2C)

const b: word = word(0x12345);
console.info(b); // 9029 (0x2345)

const c: dword = dword(0xDEADBEEF);
console.info(c); // 3735928559 (0xDEADBEEF)
```

Because the runtime representation is a primitive number, values can be used directly in arithmetic expressions. However, ordinary arithmetic does not preserve the branded type at compile time.

### Bit Manipulation

Bit positions are zero-based, with position 0 representing the least significant bit (LSB).

```ts
import { byte } from "@libslm/binary";

const value = byte(0b00001010);

console.info(byte.get(value, 1));      // 1
console.info(byte.get(value, 0));      // 0

console.info(byte.set(value, 0));      // 11 (0b00001011)
console.info(byte.clear(value, 1));    // 8  (0b00001000)
console.info(byte.toggle(value, 0));   // 11 (0b00001011)
```

The bit-manipulation methods are:

| Method                  | Description                    |
|:------------------------|:-------------------------------|
| get(value, position)    | Reads a bit, returning 0 or 1. |
| set(value, position)    | Sets a bit to 1.               |
| clear(value, position)  | Sets a bit to 0.               |
| toggle(value, position) | Inverts a bit.                 |

Invalid bit positions are rejected.

### Bitwise Operations

All bitwise results are normalized to the factory's width.

```ts
import { byte } from "@libslm/binary";

const a = byte(0b11001100);
const b = byte(0b10101010);

console.info(byte.and(a, b)); // 136 (0b10001000)
console.info(byte.or(a, b));  // 238 (0b11101110)
console.info(byte.xor(a, b)); // 102 (0b01100110)
console.info(byte.not(a));    // 51  (0b00110011)
```

### Bit Rotation

Rotation moves bits around the fixed-width value. Bits that leave one end wrap around to the other.

```ts
import { byte } from "@libslm/binary";

const value = byte(0b10000001);

console.info(byte.rotateLeft(value, 1));  // 3   (0b00000011)
console.info(byte.rotateRight(value, 1)); // 192 (0b11000000)
```

Rotation counts can exceed the width; the effective count is reduced modulo the width. Negative counts rotate in the opposite direction.

### Signed and Unsigned Values

Binary values are unsigned by default. Use toSigned() to interpret the value using two's-complement representation.

```ts
import { byte } from "@libslm/binary";

const value = byte(0xFF);

console.info(byte.toUnsigned(value)); // 255
console.info(byte.toSigned(value));   // -1
```

The same bit pattern can therefore represent different numeric values depending on whether it is interpreted as signed or unsigned.

### Formatting

Convert values to padded binary or uppercase hexadecimal strings.

```ts
import { byte } from "@libslm/binary";

const value = byte(0xCA);

console.info(byte.toBinaryString(value)); // "11001010"
console.info(byte.toHexString(value));    // "CA"

console.info(byte.toBinaryString(value, { prefix: true })); // "0b11001010"
console.info(byte.toHexString(value, { prefix: true }));    // "0xCA"
```

Binary strings are padded to the full bit width. Hexadecimal strings are padded to the number of digits required to represent the width.

### Packing and Unpacking

Factories for nibble, byte, word, and dword support packing and unpacking. The partType factory determines the width of each part.

Parts are processed in **most-significant-part-first** order.

```ts
import { nibble, word } from "@libslm/binary";

const value = word.pack(nibble, nibble(0x1), nibble(0x2), nibble(0xA), nibble(0xF));

console.info(value); // 4783 (0x12AF)

const parts = word.unpack(value, nibble);

console.info(parts); // [1, 2, 10, 15]
```

The number of parts must match the target width. For example, a 16-bit word can be packed from four 4-bit nibbles or two 8-bit bytes.

### Byte Conversion and Endianness

The byte, word, and dword factories support conversion to and from byte arrays.

- **Big-endian** – Most significant byte first.
- **Little-endian** – Least significant byte first.

```ts
import { word } from "@libslm/binary";

const value = word(0x1234);

console.info(word.toBytes(value)); // [18, 52]
console.info(word.toBytes(value, "big-endian")); // [18, 52]
console.info(word.toBytes(value, "little-endian")); // [52, 18]

console.info(word.fromBytes([0x12, 0x34])); // 4660 (0x1234)
console.info(word.fromBytes([0x34, 0x12], "little-endian")); // 4660 (0x1234)
```

The byte arrays contain ordinary JavaScript numbers from 0 to 255.

### Factory Capabilities

Available methods depend on the factory's width:

| Factory | Core operations | Pack / unpack | Byte conversion |
|:--------|:---------------:|:-------------:|:---------------:|
| bit     |        ✅       |      🔲       |       🔲        |
| nibble  |        ✅       |      ✅       |       🔲        |
| byte    |        ✅       |      ✅       |       ✅        |
| word    |        ✅       |      ✅       |       ✅        |
| dword   |        ✅       |      ✅       |       ✅        |

All factories are callable constructors and expose size, mask, and signMask.

## 🛣️ Roadmap

| Status | Feature                                               |
|:------:|:------------------------------------------------------|
|   ✅   | Branded fixed-width primitive types                   |
|   ✅   | Type-specific factories and width metadata            |
|   ✅   | Bit manipulation and bitwise operations               |
|   ✅   | Left and right bit rotation                           |
|   ✅   | Signed and unsigned conversion                        |
|   ✅   | Binary and hexadecimal formatting                     |
|   ✅   | Packing and unpacking                                 |
|   ✅   | Big-endian and little-endian byte conversion          |
|   ✅   | Boundary and type-level tests                         |
|   🔲   | Benchmark against equivalent native number operations |
|   🔲   | Further documentation and usage examples              |
|   🔲   | Floating-point support                                |

## 📝 Notes

Libslm Binary is designed for fixed-width integer manipulation, not as a replacement for JavaScript's native number system.

JavaScript bitwise operators use 32-bit integer conversions, while ordinary numbers use IEEE 754 double-precision floating-point representation. This library provides a consistent fixed-width interface around those behaviors.

The branded types improve compile-time distinctions, but they do not create runtime wrapper objects or prevent values from being used as ordinary numbers. Runtime validation and normalization enforce the behavior of the library's operations.

The library is experimental. Expect the API to evolve as implementation, tests, benchmarks, and documentation mature.