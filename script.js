var novoproduto = document.getElementById("btAdd")
novoproduto.addEventListener("click", adicionarNovo)

function adicionarNovo (){

    const modal = document.querySelector(".modal");
    modal.classList.add("ativa")

}

var enviou = document.getElementById("send")
enviou.addEventListener("click", removeModal)

function removeModal (){

var filein = document.getElementById("file").files[0];
var colorin = document.getElementById("color").value;
var namein = document.getElementById("name").value;
var codin = document.getElementById("cod").value;
var storagein = document.getElementById("storage").value;
var pricein = document.getElementById("price").value;
var pricesellin = document.getElementById("price-sell").value;

var novaLinha = document.createElement("tr");

var collFile = document.createElement("td");
if (filein) {
    var img = document.createElement("img");
    img.src = URL.createObjectURL(filein);
    img.width = 50; 
    img.height = 50;
    collFile.appendChild(img);
} else {
    collFile.innerText = "Sem imagem";
}

var collColor = document.createElement("td");
collColor.innerText = colorin;

var collName = document.createElement("td");
collName.innerText = namein;

var collCod = document.createElement("td");
collCod.innerText = codin;

var collStorage = document.createElement("td");
collStorage.innerText = storagein;

var collButtons = document.createElement("td");
collButtons.innerHTML = `
    <span>1</span>
    <button>-</button>
    <input class="in-value" type="number">
    <button>add</button>
    <button>+</button>
    <span>1</span>
`;

var collPrice = document.createElement("td");
collPrice.innerText = "R$ " + pricein;

var collPriceSell = document.createElement("td");
collPriceSell.innerText = "R$ " + pricesellin;

var collEdit = document.createElement("td");
collEdit.innerHTML = `
    <button>Editar</button>
    <button>Excluir</button>
`;
var collPriceall = document.createElement("td")
collPriceall.innerText = storagein * pricein

novaLinha.appendChild(collFile);
novaLinha.appendChild(collColor);
novaLinha.appendChild(collName);
novaLinha.appendChild(collCod);
novaLinha.appendChild(collStorage);
novaLinha.appendChild(collButtons)
novaLinha.appendChild(collPrice);
novaLinha.appendChild(collPriceSell);
novaLinha.appendChild(collPriceall)
novaLinha.appendChild(collEdit);

filein = document.getElementById("file").value = ""
colorin = document.getElementById("color").value = ""
namein = document.getElementById("name").value = ""
codin = document.getElementById("cod").value = ""
storagein = document.getElementById("storage").value = ""
pricein = document.getElementById("price").value = ""
pricesellin = document.getElementById("price-sell").value = ""

document.querySelector("table tbody").appendChild(novaLinha);

    const modal = document.querySelector(".modal");
    modal.classList.remove("ativa")

}
