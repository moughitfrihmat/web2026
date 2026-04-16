const user={
    name:"ali",
    skills:["js"]
};

let usercreate=Object.create(user)
let userassign=Object.assign({},user)
user.skills.push("react");

console.log(usercreate.skills);//['js', 'react']
console.log(userassign.skills);//['js', 'react']

user.skills=["pythhon"];
console.log(usercreate.skills);//['pythhon']
console.log(userassign.skills);//(2)['js', 'react']

//2

const user2={
    name:"ali",
    skills:["js"]
};

const a=Object.create(user2);
const b=Object.assign({},user2);
user2.name="omar";
a.name="maryam";
console.log(user2.name)
console.log(a.name);
console.log(b.name);

// 3
  const user3={
    name:"maryam",
    skills:["python"]
  }
//object.create :: rabt machi copy
const n=Object.create(user3);
// ya3ni ida tlbti n.name kimchi y9alb f user
console.log(n.name);//maryam


//object.assign :: 5da copy mn user wnzla f assign

const p=Object.assign({},user3);

//ya3ni ida tlbti name 3ando nos5a dyalo bohdo 
console.log(p.name);

// object.create ki rbt 
// object.assign kinsa5


