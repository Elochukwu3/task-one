export function getStringLength(str) {
    return str.length;
}

export function isPalindrome(str) {
    const cleanedStr = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    return cleanedStr === cleanedStr.split('').reverse().join('');
}

export function countUniqueCharacters(str) {
    const uniqueChars = new Set(str);
    return uniqueChars.size;
}

export function countWords(str) {
    return str.trim().split(/\s+/).length;
}

import { createHash } from 'crypto';

export function computeSHA256Hash(str) {
    return createHash('sha256').update(str).digest('hex');
}

export function getCharacterFrequency(str) {
    const frequency = {};
    for (const char of str) {
        frequency[char] = (frequency[char] || 0) + 1;
    }
    return frequency;
}