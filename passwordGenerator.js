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

function buildPassword(length) {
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

