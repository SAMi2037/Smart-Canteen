/**
 * Cryptographic utility for client-side password hashing.
 * Uses the browser's native Web Crypto API (crypto.subtle) with SHA-256 and unique per-user salts.
 */
const CryptoService = {
  /**
   * Generates a cryptographically secure random salt in hex string format.
   * @param {number} byteLength 
   * @returns {string} Hex string representation of the salt
   */
  generateSalt(byteLength = 16) {
    const array = new Uint8Array(byteLength);
    window.crypto.getRandomValues(array);
    return Array.from(array)
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  },

  /**
   * Hashes a password combined with a salt using SHA-256.
   * @param {string} password 
   * @param {string} salt 
   * @returns {Promise<string>} Hex string of the resulting hash
   */
  async hashPassword(password, salt) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + '::' + salt);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }
};
