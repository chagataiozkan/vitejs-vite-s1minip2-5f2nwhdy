function resetNeeded(userPasswords = []) {
  let resetNeededPasswords = [];
  for (let i = 0; i < userPasswords.length; i++) {
    if (userPasswords[i].length < 8) {
      resetNeededPasswords.push(userPasswords[i]);
    } else if (userPasswords[i] === userPasswords[i].toLowerCase()) {
      resetNeededPasswords.push(userPasswords[i]);
    } else if (userPasswords[i] === userPasswords[i].toUpperCase()) {
      resetNeededPasswords.push(userPasswords[i]);
    }
  }
  return resetNeededPasswords;
}

resetNeeded();
module.exports = resetNeeded;
