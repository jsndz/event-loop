
export class Task {
    constructor(type) {
        this.type = type;
        this.queue = null; 

        switch (type) {
            case "setTimeout":
                this.queue = "macro";
                this.fn = () => {
                    console.log("[setTimeout]", this.queue);
                };
                break;

            case "setInterval":
                this.queue = "macro";
                this.fn = () => {
                    console.log("[setInterval]", this.queue);
                };
                break;

            case "promise":
                this.queue = "micro";
                this.fn = () => {
                    console.log("[Promise.then]", this.queue);
                };
                break;

            case "asyncAwait":
                this.queue = "micro";
                this.fn = () => {
                    console.log("[async/await]", this.queue);
                };
                break;

            case "microtask":
                this.queue = "micro";
                this.fn = () => {
                    console.log("[queueMicrotask]", this.queue);
                };
                break;

            case "callback":
                this.queue = "callstack";
                this.fn = () => {
                    console.log("[callback]", this.queue);
                };
                break;

            case "mutationObserver":
                this.queue = "micro";
                this.fn = () => {
                    console.log("[MutationObserver]", this.queue);
                };
                break;

            case "raf":
                this.queue = "render";
                this.fn = () => {
                    console.log("[requestAnimationFrame]", this.queue);
                };
                break;

            case "fetch":
                this.queue = "network";
                this.fn = () => {
                    console.log("[fetch]", this.queue);
                };
                break;

            case "sync":
                this.queue = "callstack";
                this.fn = () => {
                    console.log("[sync]", this.queue);
                };
                break;

            default:
                this.queue = "unknown";
                this.fn = () => {
                    console.log("[unknown]", this.queue);
                };
        }
    }

    run() {
        this.fn();
    }
}
