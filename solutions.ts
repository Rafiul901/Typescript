//Problem-1
function filterEvenNumbers(arr: number[]):number[]{
    let evenArr =[]
 for(let num of arr){
    if(num%2 ===0){
        evenArr.push(num)
    }
    
 }
 return evenArr
}

//Problem-2
function reverseString(str:string):string{
    return str.split('').reverse().join('')
}

//Problem-3
type strOrNum =string|number;
function checkType (input:strOrNum):string{
    if(typeof input ==="string" ){
        return "String"
    }
    else{
        return "Number"
    }
}

//Problem-4
function getProperty<T,K extends keyof T>(object:T,key:K):T[K]{
return object[key]
}

//Problem-5
interface Book{
    title:string;
    author:string;
    publishedYear:number;
}

function toggleReadStatus(book:Book):Book & {read:boolean}{
    return{
        ...book,
        read:true
    }
}

//Problem-6
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class stud extends Person{
    grade:string;

    constructor(name:string,age:number,grade:string){
        super(name, age);
        this.grade = grade;
    }

    getInfo():string{
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}

//Problem -7
function getIntersection(firstArray:number[],secondArray:number[]):number[]{
    return firstArray.filter(n=>secondArray.includes(n))
}
