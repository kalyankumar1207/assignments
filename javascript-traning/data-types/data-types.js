//Syntax tpo store data in Javascript

//Syntax : Declaration Variable => Data ;

//Based on on the nature of the data types,data types in JavaScript are divided into two different categories.

//1. Primitive data types => Immutable data types : meaning, can't change the original value
//2. Non-Primitive data types => Mutable data types: meaning the  original value can be modified.

//Immutable data types
let a = 10;
a+10;
console.log(a);

//Mutable data types

let empData = {
    "name": "Kalyan Kumar",
    "id"  : 1290
}
empData.age = 27
console.log(empData);




/******************************************** */
/*********Primitive-Datatypes**************** */
/******************************************** */


//number => The data type that can store numbers with decimals or without decimals is called the number data type.
//Number should be stored without any quotation.

let num1 = 10;
let num2 = 10.62;

console.log(typeof num1);
console.log(typeof num2);


//string => The Datatype that can store a collection od characters.
//String should be stored always within the quotations: single quotes, double quotes, or backticks
let str1 = 'Hello';


let name1 = ' "Mr"  Kalyan Kumar';
let name2 =  " 'Mr'  Kalyan Kumar";

console.log(name1);
console.log(name2);


//backticks will be used to store the dynamic string.

let firstName = "Sai";
let lastName = "Kalyan";


//normal way
let empInfo = "Employee first name is "+firstName+", and last name is "+lastName;

//with backticks

let newEmpInfo = `Employee first name is ${firstName}, and last name is ${lastName}`;
console.log(newEmpInfo);


//boolean => A boolean represents the result of a condition in the form of true or false.
let isJavascriptFun = true;
let isSkyGreen = false;

console.log(typeof isJavascriptFun);
console.log(typeof isSkyGreen);


//undefined => undefined is variable that has been declared but not assigned to my value yet.

let empAge;
console.log(empAge);

//null => null  represents a variable that has been declared and assigned a 'null' value intentionally.

let salary = 100000;
salary = null;
console.log(salary);

//symbol




/******************************************** */
/*********Non-Primitive-Datatypes*********** */
/******************************************** */


//object => object datatype represents a collection of key-value pairs stored together.


//Before Object
let empName = "Kumar";
let empId = 1290;
let visaStatus = true; 
let city = "Hyderabad";
let state = "Telangana" ;
let country = "India";


//After Object
let empDataA = {
    "name": "Kumar",
    "id": 1290,
    "visaStatus": true,
    "city": "Hyderabad",
    "state": "Telangana",
    "country": "India"
};


console.log(empDataA);