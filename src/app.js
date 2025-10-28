const delayedPromise = (value, delay) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const result = value + ", " + delay;
            console.log("Resolved:", result);
            resolve(result);
        }, delay);
    });
};

const randomPromises = [
    delayedPromise("Promise Finished!", 1200),
    delayedPromise("Promise Finished!", 2400),
    delayedPromise("Promise Finished!", 200),
    delayedPromise("Promise Finished!", 2900),
    delayedPromise("Promise Finished!", 1290)
];

Promise.all(randomPromises).then((results) => {
    console.log("All promises resolved:");
    console.log(results);
});

const randomDelay = (value) => {
    const delay = Math.floor(Math.random() * 4000) + 1000;
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(value + " (delay: " + delay + "ms)");
        }, delay);
    });
};

const secondRandomPromises = [
    randomDelay("Promise 1"),
    randomDelay("Promise 2"),
    randomDelay("Promise 3"),
    randomDelay("Promise 4"),
    randomDelay("Promise 5")
];

Promise.race(secondRandomPromises).then(result => {
    console.log("The fastest promise:", result);
});