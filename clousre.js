// Example 1: Closure Counter
function outer() {
    let count = 0; // changed const to let

    function inner() {
        count++;
        console.log(count);
    }

    return inner;
}

const a = outer();
a(); // 1
a(); // 2
a(); // 3


// Example 2: Bank Account Closure
function bank(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            console.log("Initial amount ::", balance);
            balance += amount;
            console.log("Deposited amount ::", amount);
            console.log("Total amount ::", balance);
        },

        withdraw(amount) {
            console.log("Initial amount ::", balance);

            if (amount > balance) {
                console.log("Insufficient balance");
                return;
            }

            balance -= amount;
            console.log("Withdrawal amount ::", amount);
            console.log("Total balance ::", balance);
        },

        checkBalance() {
            console.log("Current balance ::", balance);
        }
    };
}

const c = bank(1000);
c.deposit(100);
c.withdraw(20);
c.checkBalance();


// Example 3: Multiplier Closure
function multi(factor) {
    return function (num) {
        return factor * num;
    };
}

const t = multi(5);
console.log(t(10)); // 50
let fruit = ["apple", "banana", "mango"];
let fruits = new Array("apple", "banana", "mango");
fruits.pop();
console.log(fruits);


