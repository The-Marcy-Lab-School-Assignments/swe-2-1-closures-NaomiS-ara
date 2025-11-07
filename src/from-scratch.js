const makeIdFunc = () => {
  let id = 0; // variable enclosed by the inner function

  return () => {
    id += 1;  // increment the counter each time it's called
    return id; // return the updated value
  };
};


const makePasswordChecker = (correctPassword) => {
  let attempts = 0; // keeps track of failed attempts

  return (guess) => {
    // if account is already locked
    if (attempts >= 3) {
      return "Account locked";
    }

    // if the password is correct
    if (guess === correctPassword) {
      return true;
    }

    // if the password is incorrect
    attempts += 1;

    // lock account after 3 failed attempts
    if (attempts >= 3) {
      return "Account locked";
    }

    return false;
  };
};



const makeMultiplier = (multiplier) => {
 return (numbers) => {
    return numbers.map(num => num * multiplier);
  };
};


const makeFilterByLength = (length) => {
return (strings) => {
    return strings.filter(str => str.length <= maxLength);
  };
};

const makeGradeTracker = () => {
  let grades = []; // private variable — not directly accessible

  return {
    addGrade: (grade) => {
      if (typeof grade === 'number' && grade >= 0 && grade <= 100) {
        grades.push(grade);
        return true;
      }
      return false;
    },

    getAverage: () => {
      if (grades.length === 0) return 0;
      const total = grades.reduce((sum, grade) => sum + grade, 0);
      return total / grades.length;
    }
  };
};

const makeShoppingList = () => { 

 let items = []; // private variable — cannot be accessed directly

  return {
    getItems: () => {
      // return a copy to prevent outside modification
      return [...items];
    },

    addItem: (item) => {
      if (typeof item !== 'string' || item.trim() === '') {
        console.log('Invalid item.');
        return items.length;
      }

      items.push(item);
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`);
      return items.length;
    },

    removeItem: (item) => {
      const index = items.indexOf(item);

      if (index === -1) {
        console.log(`${item} not found.`);
        return false;
      }

      items.splice(index, 1);
      console.log(`${item} successfully removed. You now have ${items.length} item(s).`);
      return true;
    }
  };

}


module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
