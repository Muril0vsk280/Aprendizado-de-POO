class Pessoas{
    constructor(nome, idade,profissao,tarefa){
this.nome = nome 
this.idade = idade
this.profissao = profissao
this.tarefa = tarefa
this.energia = 100
this.dinheiro = 0 
}

receberSalario(){
 if(this.dinheiro == 0){
this.dinheiro = this.dinheiro + 1000
console.log(`${this.nome} Recebeu seu salario com o valor de ${this.dinheiro}`)
 }
}

apresentar(){
    console.log(`Ola meu nome é ${this.nome}, tenho ${this.idade} anos, e sou ${this.profissao}`)
}

cumprimenta(outrapessoa){
console.log(`Ola e ${outrapessoa.nome}, meu nome é ${this.nome}, Como voce esta ? ${outrapessoa.nome}, responde: Tudo sim e com você 
    ${this.nome} Responde: Tudo sim, obrigado por perguntar`
)
}



trabalhar(){
    if(this.energia >= 10 ){
 this.energia = this.energia -10
 console.log(`${this.nome} está ${this.tarefa} Energia caiu para ${this.energia}`)
    }else{
        console.log(`${this.nome} está exausto. Precisa dormir`)
    }

}


dormir(){
    this.energia = 100
    console.log(`${this.nome} Recuperou as energias! `)
}

compras(){
    if(this.dinheiro >= 500 ){
        this.dinheiro=this.dinheiro - 500;
        console.log(`${this.nome} Fez compras e seu saldo é de ${this.dinheiro}`)
    }

        
}
}

const p1 = new Pessoas('Fredin',26,'Operador de Maquina','Fredin esta trabalhando.')
const p2 = new Pessoas('Rodrigo',42,'Percusionista','Rodrig')
const p3 = new Pessoas('Fredin',26,'Operador de Maquina','Fredin esta trabalhando.')

p1.trabalhar()
p1.apresentar()
p1.cumprimenta(p2)
p1.receberSalario()
p1.compras()


