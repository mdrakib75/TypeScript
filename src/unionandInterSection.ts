type userRole = "admin" | "user";
const DashBoard = (role: userRole) => {
  if (role === "admin") {
    return "Admin Dashboard";
  } else if (role === "user") {
    return "User DashBoard";
  } else {
    return "Guest DashBoard";
  }
};


// Intersection 

type Employ = {
    id:string;
    name:String;
    phoneNo: string
}

type Manager = {
    designation:string;
    teamSize:number;
}

type EmployManager = Employ & Manager

const RakibKazi : EmployManager = {
    id:"123",
    name:"saib",
    phoneNo :"23452",
    designation:"w0hwgh",
    teamSize:20
}