# Experiment 01: Node.js Event-Driven Programming and Event Loop

## Aim
To demonstrate asynchronous non-blocking execution, Event Loop phases (Microtasks vs Macrotasks), and custom event handling using Node.js `EventEmitter`.

## Steps to Run
1. Navigate to `Experiment-01-Event-Loop/`
2. Run `node index.js`

## Result
The program prints synchronous calls first, followed by `process.nextTick`, Promises, `setTimeout`/`setImmediate`, and custom `EventEmitter` logs in exact Event Loop priority order.
