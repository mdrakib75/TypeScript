// Spread oparetor

const friend = ["Maruf","Sumon"];

const schoolFriends = ["Rakib","Asraf","Ratul"];

const collageFriends = ["Sakib","Zishan","Taj"];

friend.push(...schoolFriends)

console.log(friend)



// Rest Oparetor

const sendInvite = (...friends: string[])  => {
    friends.forEach((friend:string) => 
        console.log(`Send Invitation to ${friend}`));
};

sendInvite("Rakib","Ratul","Maruf","Sumon","Rahim");