class Person{
    Constructor(name,age,occupation){
        this.name = name;
        this.age = age;
        this.occupation = occupation;

    } 
    displayInfo(){
        console.log("Name:" this.name);
        console.log("Age:" this.age);
        console.log("Occupation:" this.occupation);
        console.log("----------------------------");

    }
}
const person1 = new Person("Shanshan", 19, "Tambay");
      person1.displayInfo();