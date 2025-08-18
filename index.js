
// Classe mãe (Abstração)
class Personagem {
constructor (nome) {
this.nome = nome;
}
atacar()  
{
console.log(`${this.nome} está atacando.` );

}
}
// Classes filhas (Herança)
class Guerreiro extends Personagem {

atacar() {
console. log(`${this.nome} lança uma espada!`);

}
}

class Mago extends Personagem {
atacar() {
console.log(`${this.nome}lança um feitiço!`);
}
}

class Arqueiro extends Personagem {
atacar() {
console.log(`${this.nome} flechada!`);
}
}


// Polimorfismo
const personagens = [
new Guerreiro ("Arthur"),
new Mago ("Merlin"),
new Arqueiro ("yevegeny")
];

console.log(personagens);

