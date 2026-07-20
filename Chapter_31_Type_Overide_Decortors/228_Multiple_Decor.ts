function beforeSomething(target: any, methodName: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value;

    descriptor.value = function (this: any, ...args: any[]) {
        console.log("EAT");
        return original.apply(this, args);
    };
}

function BeforeSomeSomeThing(target: any, methodName: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value;

    descriptor.value = function (this: any, ...args: any[]) {
        console.log("SLEEP");
        return original.apply(this, args);
    };
}

class Dog {
    @beforeSomething
    @BeforeSomeSomeThing
    bark() {
        return "woof";
    }
}

let r = new Dog().bark();
console.log(r);