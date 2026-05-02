// Object Destructuring

const user = {
    id:70,
    name:{
        firstName:"Rakib",
        lastName:"Kazi"
    },
    favouriteColor:"White",
    hobby:"Gaming",
    gender:"Male"

}

// const myFavouriteColor = user.favouriteColor;
// const myfirstName = user.name.firstName;

const {favouriteColor,name:{firstName},hobby:myHobby} = user
console.log(firstName);


// Array Destructuring

const friends = ["Rakib","Sakib","Maruf"]
const [, ,MyFriend]= friends;
console.log(MyFriend)