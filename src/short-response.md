# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming? 

### Response 1

To start off, Encapsulation refers to the bundling of data with the methods that operate that data into a single object. 

The core principles of **encapsulation** in object-oriented programming are:

1. **Data hiding:** Internal object details (like fields or implementation logic) are hidden from external access. Only necessary information is exposed through public methods.
2. **Controlled access:** Access to an object’s data is managed through getters, setters, or public interfaces, ensuring proper validation and maintaining object integrity.
3. **Modularity:** Each object manages its own state and behavior, promoting separation of concerns and easier maintenance.
4. **Abstraction:** Encapsulation supports abstraction by exposing only essential functionality while concealing the internal workings.

---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1,2,3,4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

A closure is a feature in JavaScript where an inner function has access to variables defined in its outer function’s scope, even after that outer function has finished executing.
In the example, the callback function inside map() forms a closure because it accesses the variable multiplier from the outer function multiplyNumsBy. Even though map() executes its callback separately, the callback still “remembers” the value of multiplier, demonstrating closure behavior.


---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise: function() {
      console.log(`${this.name} the ${this.species} says ${sound}`);
    }
  }
  return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3

The this keyword refers to the object that the current function is being executed on — it represents the execution context.
In the given code, this.name and this.species return undefined because the makeNoise method is defined as an arrow function. Arrow functions don’t have their own this; instead, they inherit it from the surrounding (lexical) scope. In this case, this does not refer to the animal object but to the outer context, where name and species are undefined.
To fix this, you can define makeNoise as a regular function, which binds its own this to the object that calls it:
