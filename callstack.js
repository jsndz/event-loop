// this is callstack



const callstack = [];

export function cs() {
    while (callstack.length != 0) {
        const task = callstack[callstack.length-1];
        callstack.pop();
        task.run();
    }
   
}


export default callstack;
