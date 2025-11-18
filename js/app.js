let box = [];
let lista = document.getElementById('lista-amigos');

function adicionar(){
    let amigoAdd = document.getElementById('nome-amigo');
    box.push(amigoAdd.value);
    if(lista.innerHTML==""){
        lista.innerHTML = amigoAdd.value;
    }else{
        lista.innerHTML = lista.innerHTML + ', ' + amigoAdd.value;
    };
    amigoAdd.value = '';
};

function sortear(){
    console.log(box);
    box.forEach((element) => map.set(Math.random()),{
        
    });
    console.log(box)
};
    
function reiniciar(){
    box = [];

    lista.innerHTML = '';
};