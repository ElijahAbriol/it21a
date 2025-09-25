class Warrior extends Hero(){
    useAbility(){
        console.log(`${this.name} uses power strike`);
    }
    const warrior = new Warrior ("Shanshan", 100, 10);
    console.log(Warrior.useAbility());

}

class Wizard extends Hero{
    Constructor(name, health, attack, mana){
        super(name,health,attack);
        this.mana=mana;

useAbility(){
    console.log(`$(this.name} casts fireball! `);

    const mage = new Mage ("Suling", 80, 8, 50);
    mage.useAbility();
    
}
    }
}