 /* 
 
 duas formas de executar as classes
  
classe e como se fosse uma forma 
class sempre deve começa com letra Mauscula.

  1º ex  
 class Person {
    name;
    age;

    talk(){ 
        console .log (`hello my name is ${this.name} and i'm ${ this.age} years old`)}
}
 
 const newPerson =  new Person() 
  newPerson.name = "Rafaela"
  newPerson.age = 21
newPerson.talk()*/

//2º ex
 class Person {
    constructor (name,age){ 
        console.log(`hello i'm ${name}`)
        this.name = name
        this.age = age
    }

    talk(){
        console.log(`hello my name is ${this.name} and i'm ${this.age} years old`)}// sempre lembrar de colocar crazy pra fucionar os ${""}
 }


 const newPerson = new Person ("Rafaela", 21 )
 const newPerson1 = new Person ("Matheus", 22)


newPerson.talk()
newPerson1.talk()
