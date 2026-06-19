const user = {
    name: 'Alice',

    logNormal() {
        setTimeout(function() {
            console.log('Normal:', this.name);
        }, 100);
    },

    logArrow() {
        setTimeout(() => {
            console.log('Arrow:', this.name);
        }, 100);
    }
};

user.logNormal();
user.logArrow();
// */
// Decode//Explanation;
// 1. the value name is 'Allice'
// 2.A nomal funcitons creates its own this context
// 3. Arrow functions do not create their own this context.
// 4. Sets timeout wait 100 millisecondsThe `this` value in arrow functions. 
// 5. The arrow functions keeps referance to user.logArrow
// 6.This exaple demosrates the diffrent between normal function and arrow functions.
// 7.Therefore, console.log('normal:',this.name) prints:


// Out put:
// Normal: Undefined
// Aroow: Alice
// */


