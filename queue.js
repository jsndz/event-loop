export class Queue {
  constructor() {
    this.queue = [];
    this.head = 0;
  }

  push(task) {
    return this.queue.push(task);
  }

  pop() {
    if (this.head >= this.queue.length) {
      this.queue = [];
      this.head = 0;
      return undefined;
    }
    return this.queue[this.head++];
  }

  size() {
    return this.queue.length - this.head;
  }
}
