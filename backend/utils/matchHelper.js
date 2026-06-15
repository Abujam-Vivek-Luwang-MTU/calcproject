function calculateMatchScore(lost, found) {
  let score = 0;

  // Category Match (40%)
  if (
    lost.category &&
    found.category &&
    lost.category.toLowerCase() === found.category.toLowerCase()
  ) {
    score += 40;
  }

  // Keyword Match (up to 30%)
  const lostWords = (lost.keywords || []).map(word => word.toLowerCase());
  const foundWords = (found.keywords || []).map(word => word.toLowerCase());

  const commonKeywords = lostWords.filter(word =>
    foundWords.includes(word)
  );

  score += Math.min(commonKeywords.length * 10, 30);

  // Location Match (20%)
  if (
    lost.location &&
    found.location &&
    lost.location.toLowerCase() === found.location.toLowerCase()
  ) {
    score += 20;
  }

  // Date Match (10%)
  if (lost.dateLost && found.dateFound) {
    const diffDays =
      Math.abs(
        new Date(found.dateFound) - new Date(lost.dateLost)
      ) /
      (1000 * 60 * 60 * 24);

    if (diffDays <= 2) {
      score += 10;
    } else if (diffDays <= 5) {
      score += 5;
    }
  }

  return Math.min(score, 100);
}

module.exports = calculateMatchScore;