let a = 10; // 0000 1010 in binary
let b = 5;  // 0000 0101 in binary

// Bitwise operators    
// & Bitwise AND
// | Bitwise OR
// ^ Bitwise XOR
// ~ Bitwise NOT
// << Left shift
// >> Right shift

console.log(a & b); // 0 (0000 0000 in binary)
console.log(a | b); // 15 (0000 1111 in binary)
console.log(a ^ b); // 15 (0000 1111 in binary)
console.log(~a); // -11 (1111 0101 in binary, two's complement)
console.log(a << 1); // 20 (0001 0100 in binary)
console.log(a >> 1); // 5 (0000 0101 in binary)
