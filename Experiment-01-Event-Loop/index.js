const EventEmitter = require('events');
const eventEmitter = new EventEmitter();

// Register custom event listener
eventEmitter.on('orderPlaced', (orderId, item) => {
  console.log(`[EventEmitter] Order #${orderId} received for: ${item}`);
});

console.log('1. Start of script (Synchronous)');

setTimeout(() => {
  console.log('5. setTimeout callback (Timers phase)');
}, 0);

setImmediate(() => {
  console.log('6. setImmediate callback (Check phase)');
});

Promise.resolve().then(() => {
  console.log('4. Promise.then callback (Microtask queue)');
});

process.nextTick(() => {
  console.log('3. process.nextTick callback (Next Tick queue)');
});

// Trigger custom event
eventEmitter.emit('orderPlaced', 101, 'Arduino Uno');

console.log('2. End of synchronous execution');
