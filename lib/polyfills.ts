// Polyfills for better Arabic text support in crypto operations

// Polyfill for TextEncoder if not available
if (typeof TextEncoder === 'undefined') {
  (global as any).TextEncoder = require('text-encoding').TextEncoder;
}

// Polyfill for TextDecoder if not available
if (typeof TextDecoder === 'undefined') {
  (global as any).TextDecoder = require('text-encoding').TextDecoder;
}

// Polyfill for crypto if not available
if (typeof crypto === 'undefined') {
  (global as any).crypto = require('crypto');
}

// Safe string encoding for Arabic text
export function safeEncodeString(str: string): string {
  try {
    // Use escape/unescape for better Arabic support
    return escape(str);
  } catch (error) {
    console.warn('String encoding failed:', error);
    return str;
  }
}

// Safe string decoding for Arabic text
export function safeDecodeString(str: string): string {
  try {
    // Use escape/unescape for better Arabic support
    return unescape(str);
  } catch (error) {
    console.warn('String decoding failed:', error);
    return str;
  }
}

// Safe base64 encoding for Arabic text
export function safeBase64Encode(str: string): string {
  try {
    // Use escape/unescape for better Arabic support
    return btoa(unescape(encodeURIComponent(str)));
  } catch (error) {
    console.warn('Base64 encoding failed:', error);
    return str;
  }
}

// Safe base64 decoding for Arabic text
export function safeBase64Decode(str: string): string {
  try {
    // Use escape/unescape for better Arabic support
    return decodeURIComponent(escape(atob(str)));
  } catch (error) {
    console.warn('Base64 decoding failed:', error);
    return str;
  }
}
