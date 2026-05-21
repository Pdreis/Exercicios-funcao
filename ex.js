const produtos = [
    { id: "1", nome: "Notebook", preco: 3500 },
    { id: "2", nome: "Mouse", preco: 150 },
    { id: "3", nome: "Teclado", preco: 200 },
    { id: "4", nome: "Monitor", preco: 1200 }
];

let produtosCaros = produtos.filter(num => num.preco > 500)
console.log(produtosCaros)

let mouse = produtos.find(produto => produto.id === "2" )
console.log(mouse)

let nomesProdutos = ["Notebook", "Mouse", "Teclado", "Monitor"]
console.log(nomesProdutos)


let totalPreco = produtos.reduce((acumulador, auxiliar) => acumulador + auxiliar.preco,0)
console.log(totalPreco)