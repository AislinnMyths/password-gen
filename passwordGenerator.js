//* ----------------------------------- GLOBAL VARIABLES -------------------------------------

const charSets = [
  "abcdefghijklmnopqrstuvwxyz",
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  "0123456789",
  "!@#$%^&*()_+-=[]{}|;:,.<>?",
];

//* ----------------------------------- FUNCTIONS -------------------------------------

function randomCharacter(charString) {
  const charArray = new Uint8Array(1);
  crypto.getRandomValues(charArray);
  const index = charArray[0] % charString.length;
  return charString.charAt(index);
}

export function buildPassword(length) {
  const arrPass = [];
  for (let i = 0; i < 2; i++) {
    arrPass.push(randomCharacter(charSets[1]));
  }
  for (let i = 0; i < 3; i++) {
    arrPass.push(randomCharacter(charSets[2]));
  }
  for (let i = 0; i < 2; i++) {
    arrPass.push(randomCharacter(charSets[3]));
  }
  for (let i = 0; i < length - 7; i++) {
    arrPass.push(randomCharacter(charSets[0]));
  }
  return arrPass;
}

export function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const mixArray = new Uint8Array(1);
    crypto.getRandomValues(mixArray);
    const j = mixArray[0] % (i + 1);

    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export function verifyPass(strPass) {
  let countUpper = 0;
  let countNum = 0;
  let countSymbol = 0;

  for (const character of strPass) {
    if (charSets[1].includes(character)) {
      countUpper++;
    }

    if (charSets[2].includes(character)) {
      countNum++;
    }

    if (charSets[3].includes(character)) {
      countSymbol++;
    }
  }
  if (countNum >= 3 && countSymbol >= 2 && countUpper >= 2) {
    return true;
  } else {
    return false;
  }
}

export function createStrPass(length) {
  let shuffled;
  do {
    const arrPass = buildPassword(length);
    shuffled = shuffleArray(arrPass);
  } while (!verifyPass(shuffled));

  let myPass = shuffled.join("");
  return myPass;
}
