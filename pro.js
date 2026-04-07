let titel = document.getElementById('titel');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = 'create';
let tmp;
//حساب المجموع

function getTotal()
{
    if(price.value != ''){
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    }else{
        total.innerHTML = '';
        total.style.background = 'red';
    }
}
//اضافة منتج جديد
let dataPro;
if(localStorage.product != null){
    dataPro = JSON.parse(localStorage.product)
}else{
    dataPro =[];
}



submit.onclick = function(){
    let newPro = {
        titel:titel.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value.toLowerCase(),
    }
    
        
  
    if(mood === 'create'){
        if(newPro.count > 1){
            for(let i = 0; i < newPro.count;i++){
                dataPro.push(newPro);
            }
        }else{
            dataPro.push(newPro);
        }

    }else{
        dataPro[ tmp ] = newPro;
        mood = 'create';
        submit.innerHTML = 'create';
        count.style.display = 'block';
    }
    
    
    localStorage.setItem('product',  JSON.stringify(dataPro))
    
    clearData()
    showData()
}

//افراغ الخانات
function clearData(){
    titel.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}


//اظهار البيانات في الجدول
function showData() {
    getTotal()
    let tabel = '';
    for (let i = 0; i < dataPro.length; i++) {
        tabel += `
        <tr>
            <td>${i + 1}</td>
            <td>${dataPro[i].titel}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteData( ${i} )" id="delete">delete</button></td>
        </tr>
        `;
    }
    
    document.getElementById('tbody').innerHTML = tabel;

    
}
showData()


    let btnDelete = document.getElementById('deleteAll');
    if(dataPro.length > 0){
       btnDelete.innerHTML = `
       <button onclick="deleteAll()">delete All(${dataPro.length})</button>
       `
    
    }else{
        btnDelete.innerHTML = '';
    }
     

//
function deleteData(i){

    dataPro.splice(i,1);
    localStorage.product = JSON.stringify(dataPro);
    showData()
}
 
//
function deleteAll(){
    localStorage.clear()
    dataPro.splice(0)
    showData()
}
//
function updateData(i){
    titel.value = dataPro[i].titel;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    getTotal()
    count.style.display = 'none';
    category.value = dataPro[i].category;
    submit.innerHTML = 'update';
    mood = 'update';
    tmp = i;
    scroll({
        top:0,
        behavior:'smooth',
    })
}



let searchMod = 'titel';
//

function getSearchMod(id)
{
    let search = document.getElementById('search');
     if(id === 'searchTitel'){
        searchMod = 'titel';
       
     }else{
        searchMod = 'category';
        
     }
     search.placeholder = 'search By '+ searchMod;
search.focus()
search.value = '';
showData()
     
}
//
function searchData(value)
{
    let tabel = '';
    if(searchMod == 'titel')
    {
        for(let i = 0; i < dataPro.length;i++){
            if(dataPro[i].titel.toLowerCase().includes(value.toLowerCase())){
                tabel += `
        <tr>
            <td>${i + 1}</td>
            <td>${dataPro[i].titel}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteData( ${i} )" id="delete">delete</button></td>
        </tr>
        `;

            }
        }


    }
    
    
    else{
        for(let i = 0; i < dataPro.length;i++){
            if(dataPro[i].category.includes(value.toLowerCase())){
                tabel += `
        <tr>
            <td>${i + 1}</td>
            <td>${dataPro[i].titel}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteData( ${i} )" id="delete">delete</button></td>
        </tr>
        `;

            }
        }


    }
    document.getElementById('tbody').innerHTML = tabel;
}
