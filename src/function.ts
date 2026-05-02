
//normal function

// function addNormal(num1:number, num2:number) : number{
//     return num1 + num2;
// };
// add(2,3)


//Arrow function
// const addArrow =(num1:number, num2:number): number => num1 + num2;
// addArrow(2,3)



// Method
const poorUser = {
    Name:"Rakib",
    Balance:10,
    addBalance(value:number){
       const total= this.Balance + value
       return total;
    }
}
poorUser.addBalance(10)


// call back function
const arr : number[] = [1,2,3]
const sqrarr = arr.map((elem:number ): number => 
    elem * elem)