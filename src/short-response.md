# Section 2 — Short Response

Write your responses directly in this file. Follow markdown formatting guidelines. Check the rubric.md file to see how your short responses will be graded.

As a quick guide, check the following before submitting:

- [] Answered all parts of every question
- [] No typos or grammar mistakes (use grammarly!)
- [] Accurately uses relevant technical terminology
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Responses are concise and easy to comprehend

---

## Question 1

In your own words, explain what does _encapsulation_ refer to? Why is this concept beneficial when programming?

Provide a code snippet to illustrate _encapsulation_.

## Response 2

**encapsulation** refers to `variables` or `methods` within an `inner function` that cannot be altered essentially making them private. It lives and runs within an `outer function` and can run even after the outer function has finished.

```js
// The "outer function" declares the count variable in its scope
const makeCounter = () => {
  let count = 0;

  // the "inner function" references the count variable in the surrounding scope
  const counter = () => {
    count++;
    console.log(count);
  };

  return counter;
};
```

## Question 2

Explain what the `this` keyword is. Why is the `this` keyword useful?

In the code snippet below, what does `this` refer to?

```js
class Counter {
  constructor() {
    this.count = 0;
  }
  increment() {
    this.count++;
  }
}

const counterA = new Counter();
const counterB = new Counter();

counterA.increment();
counterA.increment();
counterA.increment();

counterB.increment();

console.log(counterA.count);
console.log(counterB.count);
```

## Response 2

the `this` keyword is useful because it allows for multiple `instances` to have the same **functionality** as it **references** the current instance that is executing the `method`. In the code snippet above, the `this` keyword is referencing the `Counter` class, meaning every new instance will have the same functionality.

## Question 3

In your own words, explain what **polymorphism** means in OOP. Provide an example in code that demonstrates polymorphism.

## Response 3

**Polymorphism** in OOP is when different `class` objects share the same `method` names but have different functionality. This is useful when having two or more class objects that share similar characteristics but need a slightly different function.

```js
class Adult {
  constructor(height) {
    this.height = height;
  }
  say() {
    return `Hi i'm an adult, my height is ${this.height}`;
  }
}
class Teenager {
  constructor(height) {
    this.height = height;
  }
  say() {
    return `Hi i'm a teenager, my height is ${this.height}`;
  }
}
```

## Question 4

You're building a game where players can raise different digital pets: Cats, Dogs, and Birds. All pets have have a `name`, `energy` level, and `happiness` level and can all `sleep`. Cats have the ability to `hunt`, dogs have the ability to `chase`, and birds have the ability to `fly`.

**Part A:** Describe in words how you would use inheritance to organize these classes.

**Part B:** Explain one advantage of using inheritance here instead of creating three completely separate classes.

## Response 4

Part A: Using inhertiance here would make it easier for the `name`, `energy` and `happiness` level and `sleep` as all pets have these traits, this is a perfect example of where **polymorphism** is useful.

Part B: The advantage of using inheritance here is to be able to pass the down the **properties** as we know each pet (or class) will share most of the same properties. This makes it easier and would require less code.
