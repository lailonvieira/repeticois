// map -> percorre uma lista e criar 

// let numero = [1, 2, 3, 4]

// let numerosdobrados = numero.map(function(num){
//     return num  * 2;
// });

// console.log(numerosdobrados); //[ 2, 4, 6, 8]


// let numerosdobradosArrow = numero .map (num => numero *2);
// console.log(numerosdobradosArrow);

// ///

// numero.map(num => {
//     let resultado = num *2;
//     return resultado;
// })

// if(idade >18 ){
//     console.log ("Maior de idade")
    
// }
// else{
//     console.log ("Menor de idade")
// }

//// FILTER -> 

// let numeros = [5 10 15 20 ]

// let MaiorQuedezaioresQuedez = numeros .filter(num => num > 10); 
// console.log(MaiorQuedez);


// reduce [0+1=1 1+2=3 3+3=6 6+4=10 ]
// let numero = [1, 2, 3, 4 ]

// let soma = numero.reduce((acumulador, auxiliar) => acumulador + auxiliar, 0);
// console.log(soma);

//
// let produto =[ 
//     {id: 1, nome: "teclado" , preço:50}
//     {id: 2,nome: "mouse", preço: 30}
//     ]

//     let item = produto .find(produto => produto.id === 2)
//     console.log(item);

//split= divide o splite em uma lista

// let frase ="JS e muito bom!!"

// //
// let palavras = frases.split(" ");

// console.log (palavras)


//

// let  nome= "  joao    ";
// let nomelimpo = nome.trim();

// console.log(nome);
// console.log(nomelimpo);


// includes

// let frutas = ["maça", "Banana"]

// let frutasincludes = frutas.includes("Banana");
// console.log(frutasincludes);


//

// let nome = "JULIANA"
// let cargo= "erica"

// console.log(nome.toLowerCasa());
// console.log(cargo..toupperCasa());


//

// let nomes = ["Pedro", "Joao","Gulherme"];

// nomes.forEach (nome => console.log ( "seu nome e ", nome));

//

// let numero = [ 1, 3, 5, 8]

// let tempar = numero.some(num => num % 2 == 0);

// console.log(tempar); 

// let numeros = [1,3, 5, 8 ]

// let todospares = numeros.every(num => num % 2 ===0)
// console.log(todospares);
 

/////////////////////////

// let numeros =[8,3,10,5]

// numeros                      

// let numeros = [3,10,5,2,4]
// let letras = ["c","a" "x" "b"]

// letras.sorte ()
// console.log(letras);

// numeros.sort ((a , b )) => 


    ////////////////////////////



// let numeros + [1 ,2 ,3];
// numeros.reverse();
// console.log (numeros);



//////////////////////////////////////
// let palavras = ["js","e","muito ","bom"]

// let frase =palavras.join('')
// console.log(frase);

///////////////////////////////////

////push
////pqp

// let lista = [ "A", "B"]

// lista.push("C");
// lista.pop();
// console.log(lista);


///////////

// let lista = ["B" ,"C"];

// lista.unshift( "A");
// lista.shift()
// console.log(lista);


//////////////////////////////////////////

// let numeros = [1, 2, 3, 4 ];
// let parte = numeros.slice(1, 3);

// console.log(parte);



/////


// let numeros = [1, 2, 3, 4]

// numeros.splice(1, 1);
// console.log(numeros);


// removando e adicionanto

// let frutas = ["BANANA", "LARANJA", "MAÇA", "MANGA"];

//     frutas.splice(0, 3, "LIMÃO", "KIWI")
//     console.log(frutas);
    


//     let frutasNovas=["BANANA", "LARANJA", "MAÇA", "MANGA"];
    
//     frutas.splice(2, 0, "LIMÃO", "KIWI")
//     console.log(frutas);



    // substitui/////////////////

// let texto = "Ola mundo!"

// let novotexto = texto.replace("mundo" , "cliente")
// console.log(novotexto);

///spoiler............

let textop = document.getElementById("texto")

let saudacao = prompt (" Digite a saudação: ")
let ;

if (saudacao == "bom dia") {
    textop.textContent = saudacao 
} else {
    textop.textContent = "sextouuuu";
}