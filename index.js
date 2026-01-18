import callstack, { cs } from "./callstack.js";
import { eventloop, microtask, callback,  } from "./eventloop.js";
import { Task } from "./task.js";

callstack.push(new Task("sync"));
callstack.push(new Task("sync"));
callstack.push(new Task("callback"));

callback.push(new Task("setTimeout"));
callback.push(new Task("setInterval"));

microtask.push(new Task("promise"));
microtask.push(new Task("microtask"));
microtask.push(new Task("mutationObserver"));
microtask.push(new Task("fetch"));


cs();
eventloop();
cs();
eventloop();
cs();
eventloop();
cs();
