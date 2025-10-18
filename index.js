class Node {
    constructor(value){
        this.value = value
        this.next = null
    }
}

class List {
    constructor(){
        this.inicio = null
    }

    inserirNoInicio(value){ // O(1)
        const novo = new Node(value)
        novo.next = this.inicio
        this.inicio = novo
    }

    inserirNoFim(value){//O(n)
        const novo = new Node(value)
    
        if (this.inicio === null) {
            this.inicio = novo
        } else {
            let n = this.inicio
            while(n.next !== null) {
                n = n.next
            }
            n.next = novo
        }
    }

    removerNoInicio(){//O(1)
        if (this.inicio === null) return;
    
        let removido = this.inicio.value
        this.inicio = this.inicio.next
        return removido
    }

    removerNoFim(){//O(n)
        if (this.inicio === null) return null;
    
        if (this.inicio.next === null) {
            let removido = this.inicio.value
            this.inicio = null
            return removido
        }
    
        let n = this.inicio
        let anterior
        while(n.next !== null) {
            anterior = n
            n = n.next
        }
        anterior.next = null
        return n.value
    }

    posicao(value){//O(n)
        let n = this.inicio
        let k = 0
    
        while (n !== null){
            if (n.value === value) {
                return k
            }
            n = n.next
            k++
        }
    
        return -1
    }

    mostrarInicio() {
        if (this.inicio === null) return null

        return this.inicio.value
    }

    mostrar(){
        let n = this.inicio
        while(n !== null){
            console.log(n.value)
            n = n.next
        }
        console.log('\n')
    }

    inserirEmOrdem(value) {
        const novo = new Node(value)

        if (this.inicio === null || value < this.inicio.value){
            novo.next = this.inicio
            this.inicio = novo;
        }else {
            let n = this.inicio
            while(n.next !== null && value > n.next.value) {
                n = n.next
            }                

            novo.next = n.next
            n.next = novo       
        }
    }

    removerDuplicados(){
        let n = this.inicio

        while (n !== null && n.next !== null) {
            if (n.value === n.next.value) {
                n.next = n.next.next;
            } else {
                n = n.next;
            }
        }
    }

    concatenar(outra) {
        if (this.inicio === null) {
            this.inicio = outra.inicio
        } else {
            let n = this.inicio
            while (n.next !== null) {
                n = n.next
            }
            n.next = outra.inicio
        }
    }

    inverterNos(){
        
        if (this.inicio === null || this.inicio.next === null) return;

        let n = this.inicio
        let proximo = null
        let anterior = null

        while(n !== null) {
            proximo = n.next
            n.next = anterior
            anterior = n
            n = proximo
        }

        this.inicio = anterior
    }

    nEsimo(idx) {
        if (idx < 0) return null;
    
        let n = this.inicio;
        let i = 0;
    
        while (n !== null) {
            if (i === idx) {
                return n.value;
            }
            n = n.next;
            i++;
        }
    
        return null;
    }

    maiorElemento() {
        if (this.inicio === null) return null;
    
        let n = this.inicio;
        let maior = n.value;
    
        while (n !== null) {
            if (n.value > maior) {
                maior = n.value;
            }
            n = n.next;
        }
    
        return maior;
    }

    menorElemento() {
        if (this.inicio === null) return null;
    
        let n = this.inicio;
        let menor = n.value;
    
        while (n !== null) {
            if (n.value < menor) {
                menor = n.value;
            }
            n = n.next;
        }
    
        return menor;
    }
}



const lista = new List()
const lista2 = new List()
lista.inserirEmOrdem(3)
lista.inserirEmOrdem(5)
lista.inserirEmOrdem(3)
lista.inserirEmOrdem(4)
lista.inserirEmOrdem(4)
lista.inserirEmOrdem(4)
lista.inserirEmOrdem(3)

lista2.inserirEmOrdem(1)
lista2.inserirEmOrdem(2)

lista.concatenar(lista2)

lista.mostrar()

