"use strict";
//drr 5sk mtghltchi
let xp=10;
console.log(xp);
//object
let car={
    title:"car",
    price:200,
    color:['white','black','red'],
    domo:function(){
        return "hello";
    }
}

console.log(car.domo())

// nested object

let user={
    firstname:"moughit",
    email:"moughit@gmail.com",
    active:false,
    phonenumber:{
        number1:67879879,
        number2:54787877
    },

    isactive:function(){
        if(user.active===true){
            return "kyn user";
        }else{
            return "la makynchi";
        }
    }

}


console.log(user.isactive());


console.log(user.phonenumber.number1);
console.log(user['phonenumber']['number1']);



console.log(user['isactive']());



// create object


let user2={};

user2.name='ahmed';

let user3={
    name:"thami"
};

console.log(user3['name']);//==>thami

user3.name="ahmed";
console.log(user3['name']);//==>ahmed

user3['age']=22;
console.log(user3['age']);//==>22

user3.hello=function(){
  return 'hello';
}

console.log(user3.hello());


let user4=new Object();

let user5=new String();
let user6=new Number();
let user7=new Boolean();
 user4.tato="mama";

 console.log(user4.tato);


 let user8=new Object({
    username:"maryam"
 });

//this keyword kichir n object likintami lilo


/*let user9={
    name:'moughit',
    getname:function(){
        return user9.name;
    }
}

console.log(user.name);*/

let user9={
    name:"moughit",
    getname:function(){
        return this.name;
    }
}
console.log(user9['getname']());

let c=this;
console.log(c);//Window 

this.alert()



// idan hnaya this ghatchir n global object
function hello(){
    return this;
}

console.log(hello())//undefined




function hello(){
    return this;
}

console.log(hello()== window)//false



let user10={
    name:"moughit",
    getname:function(){
        return `hello ${this.name}`;
    }
}



//kifach ndif ma3lomat li deja 3andi fwahd object ndifom f object jdid



let user11=Object.create(user10);

console.log(user11.getname());//moughit


user11.name="salma";
console.log(user11.getname());//hello salma


let user12=Object.create(user11,{
    age:{value:20}
});

user12.name="maryam"

console.log(user12.getname())


let user13=Object.create(user12,{
    phone:{value:4465465}
})

console.log(user13.phone)

//assign object

let a1={
    num1:1,
    hello:function(){
        return 'hello';
    }
}

let a2={
    num2:2
}


let a3={
    num3:3
}


let a4=Object.assign(a1,a2);
console.log(a4.hello());//hello
let a5=Object.assign(a4,a3);
console.log(a5);//{num1: 1, num2: 2, num3: 3, hello: ƒ}
a5.num1=22;
a5.r=100;
console.log(a5);//{num1: 22, num2: 2, num3: 3, r: 100, hello: ƒ}
console.log(a5.num1)//22


























