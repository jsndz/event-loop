import callstack, { cs } from "./callstack.js";
import { Queue } from "./queue.js";

// event loop runs when call stack becomes empty

export const microtask = new Queue();
export const callback = new Queue();

export function eventloop() {
  if (callstack.length != 0) return;
 
  const micros = [];
  while (microtask.size() > 0) {
    micros.push(microtask.pop());
  }
  
  while (callback.size() > 0) {
    callstack.push(callback.pop());
  }
  micros.reverse().forEach(t => callstack.push(t));

}
