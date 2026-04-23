function random(min, max) {
  return Math.random() * (max - min) + min;
}

// приклад
console.log(random(1, 5)); // число від 1 до 5 (не включає 5)

function isPrime(num) {
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }

  return true;
}

// приклади
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false

function sumTo(n) {
  let sum = 0;

  if (n >= 1) {
    for (let i = 1; i <= n; i++) {
      sum += i;
    }
  } else {
    for (let i = 1; i >= n; i--) {
      sum += i;
    }
  }

  return sum;
}

// приклади
console.log(sumTo(5));  // 15 (1+2+3+4+5)
console.log(sumTo(-3)); // -5 (1+0-1-2-3)