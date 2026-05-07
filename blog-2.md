Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data?

Introduction: We usually use TypeScript for writing safe code so that we do not have to deal with error that much. But 'any' completely disables this protection.Conversely, 'unknown' offers freedom while maintaining safety through type limiting.

For example:
let data: any;

data = "World;
data.toUpperCase(); // OK

data = 123;
data.toUpperCase(); //  Runtime error

We don’t know the type yet, so you must check before using it.

Conclusion:'any' is bit risky in real projects but 'unknown' we can use it for validate the data.