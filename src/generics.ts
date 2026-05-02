// dynamically generalize

// generic Array

type Generic<value> = Array <value>;

// const firends : string[] =["Rakib","Sakib","Siam"];
const firends :  Generic<string> =["Rakib","Sakib","Siam"];

// const rollNumber: number[] = [6,8,9,5] ;
const rollNumber: Generic<number> = [6,8,9,5] ;

// const isEligibleList : boolean[] = [true, false, true, false];
const isEligibleList : Generic<boolean> = [true, false, true, false];


type user = {name:string, age:number}

const userList : Generic<user> = [
    {
    name:"Rakib",
    age:20
    },
    {
    name:"Sakib",
    age:22
    }
]





type coordinate <x,y>= [x,y]
const corordinate1:coordinate<number,number> = [2,56]
const corordinate2:coordinate<string,string> = ["20","30"];