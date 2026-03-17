/**
 * Multiplie un nombre par 2
 * @param {number} n - Le nombre à multiplier
 * @returns {number} - Le résultat
 */
function timesTwo(n) {
  // Vérifier que l'entrée est bien un nombre
  if (typeof n !== 'number') {
    throw new Error('Le paramètre doit être un nombre');
  }

  return n * 2;
}

// Export de la fonction
module.exports = timesTwo;