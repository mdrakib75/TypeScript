// type Alias
type User = {
    id:number,
    name:{
        firstName:string,
        lastName:string,
    },
    gender:"Male" | "Female";
    contactNo:string;

};

const user1 : User = {
    id:123,
    name:{
        firstName:"Rakib",
        lastName:"Kazi"
    },
    gender:"Male",
    contactNo:"1234"
}

// function Alias
type func = (num1:number,num2:number) => number;
const add : func = (num1, num2) => num1 + num2;