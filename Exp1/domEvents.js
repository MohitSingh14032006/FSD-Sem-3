const EventEmitter = require('events');

const button = new EventEmitter();

// Simulate button click event
button.on('click', () => {
    console.log("Button clicked!");
});

// Simulate mouseover event
button.on('mouseover', () => {
    console.log("Mouse is over the button!");
});

// Trigger events
button.emit('click');
button.emit('mouseover');