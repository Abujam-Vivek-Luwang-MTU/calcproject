const FoundItem = require('../models/FoundItem');
const LostItem = require('../models/LostItem');
const calculateMatchScore = require('../utils/matchHelper');

exports.addFoundItem = async (req, res) => {
try {
const {
category,
description,
keywords,
dateFound,
location,
priority
} = req.body;

```
const newItem = new FoundItem({
  user: req.user.id,
  category,
  description,
  keywords: keywords ? keywords.split(',') : [],
  dateFound,
  location,
  priority: priority || 'normal',
  image: req.file ? req.file.filename : null
});

await newItem.save();

const lostItems = await LostItem.find({ category });

let bestMatch = null;
let bestScore = 0;
let confidence = 'Low';

for (const lost of lostItems) {
  const score = calculateMatchScore(lost, newItem);

  if (score > bestScore) {
    bestScore = score;
    bestMatch = lost;
  }
}

if (bestMatch && bestScore >= 50) {

  if (bestScore >= 80) {
    confidence = 'High';
  } else if (bestScore >= 60) {
    confidence = 'Medium';
  }

  newItem.matchedWith = bestMatch._id;
  newItem.matchScore = bestScore;
  newItem.matchConfidence = confidence;

  await newItem.save();

  bestMatch.status = 'matched';
  await bestMatch.save();
}

res.status(201).json({
  message: 'Found item submitted successfully',
  autoMatched: !!bestMatch,
  matchScore: bestScore,
  matchConfidence: confidence,
  matchedWith: bestMatch,
  data: newItem
});
```

} catch (error) {
console.error(error);

```
res.status(500).json({
  message: 'Server error',
  error: error.message
});
```

}
};
