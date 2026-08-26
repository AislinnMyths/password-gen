//* ----------------------------------- GLOBAL VARIABLES -------------------------------------

const charSets = [
  "abcdefghijklmnopqrstuvwxyz",
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  "0123456789",
  "!@#$%^&*()_+-=[]{}|;:,.<>?",
];

const requiredUpper = 3;
const requiredSymbol = 3;
const requiredNum = 3;
const requiredTotal = requiredNum + requiredSymbol + requiredUpper;

//* ----------------------------------- FUNCTIONS -------------------------------------

// returns cryptographically random character from a string
function randomCharacter(charString) {
  const charArray = new Uint8Array(1);
  crypto.getRandomValues(charArray);
  const index = charArray[0] % charString.length;
  return charString.charAt(index);
}

// Builds a password array with guaranteed minimums
function buildPassword(length) {
  const arrPass = [];
  for (let i = 0; i < requiredUpper; i++) {
    arrPass.push(randomCharacter(charSets[1]));
  }
  for (let i = 0; i < requiredNum; i++) {
    arrPass.push(randomCharacter(charSets[2]));
  }
  for (let i = 0; i < requiredSymbol; i++) {
    arrPass.push(randomCharacter(charSets[3]));
  }
  for (let i = 0; i < length - requiredTotal; i++) {
    arrPass.push(randomCharacter(charSets[0]));
  }
  return arrPass;
}

// Shuffles an array using Fisher-Yates algorithm with crypto randomness
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const mixArray = new Uint8Array(1);
    crypto.getRandomValues(mixArray);
    const j = mixArray[0] % (i + 1);
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Returns true if the password meets all minimum security requirements
function verifyPass(strPass) {
  let countUpper = 0;
  let countNum = 0;
  let countSymbol = 0;

  for (const char of strPass) {
    if (charSets[1].includes(char)) {
      countUpper++;
    }

    if (charSets[2].includes(char)) {
      countNum++;
    }

    if (charSets[3].includes(char)) {
      countSymbol++;
    }
  }
  return (
    countUpper >= requiredUpper &&
    countNum >= requiredNum &&
    countSymbol >= requiredSymbol
  );
}

// Generates, shuffles and verifies a password of the given length
export function createStrPass(length) {
  const len = Number(length);
  let shuffled;

  do {
    shuffled = shuffleArray(buildPassword(len));
  } while (!verifyPass(shuffled));

  return shuffled.join("");
}
