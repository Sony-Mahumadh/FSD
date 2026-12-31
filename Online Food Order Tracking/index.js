const OrderTracker = require('./orderTracker');

const tracker = new OrderTracker();

// Subscribe to stage events
tracker.on('order:placed', (order) => {
  console.log(`[EVENT] Order ${order.id} placed. Items: ${order.items.join(', ')}`);
});

tracker.on('order:prepared', (order) => {
  console.log(`[EVENT] Order ${order.id} is prepared and packed.`);
});

tracker.on('order:delivered', (order) => {
  console.log(`[EVENT] Order ${order.id} has been delivered.`);
});

tracker.on('order:error', ({ order, error }) => {
  const id = order?.id ?? 'UNKNOWN';
  console.error(`[EVENT:ERROR] Order ${id} failed -> ${error.message}`);
});

function runQueueOrderingDemo(label) {
  console.log(`\n--- Event Loop Queue Demo (${label}) ---`);
  console.log('1. Synchronous start');

  setTimeout(() => {
    console.log('5. setTimeout(..., 0) callback (timers phase)');
  }, 0);

  setImmediate(() => {
    console.log('4. setImmediate callback (check phase)');
  });

  process.nextTick(() => {
    console.log('2. process.nextTick callback (microtask / nextTick queue)');
  });

  Promise.resolve().then(() => {
    console.log('3. Promise.resolve().then (microtask queue)');
  });

  console.log('1b. Synchronous end');
}

// 1. Valid order simulation
const validOrder = {
  id: 'ORD-101',
  customer: 'Aarav',
  items: ['Hyderabadi Chicken Biryani', 'Mirchi Ka Salan'],
};

tracker.processOrder(validOrder, (err, finalOrder) => {
  if (err) {
    console.error('[CALLBACK:FINAL] Order failed:', err.message);
    return;
  }
  console.log(`[CALLBACK:FINAL] Tracking complete for ${finalOrder.id} (${finalOrder.status})`);
  runQueueOrderingDemo('after valid order');
});

// 2. Invalid order simulation (empty items)
const invalidOrder = {
  id: 'ORD-102',
  customer: 'Meera',
  items: [],
};

tracker.processOrder(invalidOrder, (err) => {
  if (err) {
    console.error(`[CALLBACK:FINAL] Rejected invalid order ${invalidOrder.id}: ${err.message}`);
  }
});

// Run a standalone queue comparison right away
runQueueOrderingDemo('startup');
