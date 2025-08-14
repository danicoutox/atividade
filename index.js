
// Classe mãe (Abstração)
class Personagem {
constructor (nome) {
this.nome = nome;
}
atacar()  
{
console.log(*${this.nome) está atacando. );
// Classes filhas (Herança)
class Guerreiro extends Personagem 1
atacar 1
console.log(${this.nome} ataca com espada!');
class Mago extends Personagem {
atacar() f
console. log('${this.nome) lança um feitiço!*);
// Aqui abaixo, você cria outra Classe filha
// 
// Polimorfismo
const personagens = [
new Guerreiro ("Arthur'),
new Mago ("Merlin"),
new Arqueiro ("yevegeny")
];