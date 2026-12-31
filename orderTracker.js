const { EventEmitter } = require('node:events');

class OrderTracker extends EventEmitter {
  constructor() {
    super();
  }

  validateOrder(order) {
    if (!order || typeof order !== 'object') {
      return 'Order must be a valid object.';
    }
    if (!order.id || typeof order.id !== 'string') {
      return 'Order ID is required.';
    }
    if (!Array.isArray(order.items) || order.items.length === 0) {
      return 'Order must contain at least one item.';
    }
    return null;
  }

  placeOrder(order, callback) {
    const validationError = this.validateOrder(order);
    if (validationError) {
      const err = new Error(validationError);
      this.emit('order:error', { order, error: err });
      return callback(err);
    }

    setTimeout(() => {
      const state = { ...order, status: 'PLACED', updatedAt: new Date().toISOString() };
      this.emit('order:placed', state);
      callback(null, state);
    }, 300);
  }

  prepareOrder(orderState, callback) {
    setTimeout(() => {
      // Example runtime failure condition
      if (orderState.items.includes('OUT_OF_STOCK_ITEM')) {
        const err = new Error(`Item out of stock for order ${orderState.id}`);
        this.emit('order:error', { order: orderState, error: err });
        return callback(err);
      }

      const state = { ...orderState, status: 'PREPARED', updatedAt: new Date().toISOString() };
      this.emit('order:prepared', state);
      callback(null, state);
    }, 600);
  }

  deliverOrder(orderState, callback) {
    setTimeout(() => {
      const state = { ...orderState, status: 'DELIVERED', updatedAt: new Date().toISOString() };
      this.emit('order:delivered', state);
      callback(null, state);
    }, 500);
  }

  processOrder(order, done) {
    this.placeOrder(order, (err, placedState) => {
      if (err) return done(err);

      this.prepareOrder(placedState, (err, preparedState) => {
        if (err) return done(err);

        this.deliverOrder(preparedState, (err, deliveredState) => {
          if (err) return done(err);
          done(null, deliveredState);
        });
      });
    });
  }
}

module.exports = OrderTracker;
