const itemForm = document.querySelector('#item-form')
const itemInput = document.querySelector('#item-input')
const filter = document.querySelector('#filter')
const item_list = document.querySelector('#item-list')
//const inputButton = document.querySelector('.btn')
const clearButton = document.querySelector('#clearAll')
const btnAddtask = document.querySelector('#btnAddtask')
const btnAddHeading = document.querySelector('#btnAddHeading')
let draggedItem = null;


function addItem(e){
    
    e.preventDefault();
/*
    //check not blank
    if(itemInput.value===''){
        alert('Item name cannot be blank');
        return;
    }

    //check not already in the list
    const items = document.querySelectorAll('span');
    let abort = false;

    items.forEach(function (item) {
        if(item.textContent === itemInput.value){
            alert('This item already exists');
            abort=true
            return
        }
    })
    if(abort==true){return;}
*/
    //Create the elements and append

    const newItem = document.createElement('li');
    newItem.setAttribute('draggable','true');


    //const chk = document.createElement('i');
    //chk.className = 'fa-regular fa-square-check';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    const newSpan = document.createElement('span')
    newSpan.innerText = 'New task'; //'NewitemInput.value
    newSpan.setAttribute('contenteditable',true)
    //newItem.appendChild(document.createTextNode(itemInput.value));

    const btn = document.createElement('button');
    btn.className='remove-item btn-link text-red';

    const icon = document.createElement('i');
    icon.className='fa-solid fa-xmark';

    btn.appendChild(icon);
    newItem.appendChild(checkbox);
    newItem.appendChild(newSpan);
    newItem.appendChild(btn);
    item_list.appendChild(newItem);

    rebuildLocalStorage();

    itemInput.value='';
    checkUI();
}

function addHeading(e){
    e.preventDefault();

    const newItem = document.createElement('li');
    newItem.setAttribute('draggable','true');

    const newSpan = document.createElement('span')
    newSpan.innerText = 'New heading'; //'NewitemInput.value
    newSpan.setAttribute('contenteditable',true)
    newSpan.className='bold';

    const btn = document.createElement('button');
    btn.className='remove-item btn-link text-red';

    const icon = document.createElement('i');
    icon.className='fa-solid fa-xmark';

    btn.appendChild(icon);

    newItem.appendChild(newSpan);
    newItem.appendChild(btn);
    item_list.appendChild(newItem);
    rebuildLocalStorage();

    itemInput.value='';
    checkUI();
}


function deleteItem(e){
    
    if (e.target.nodeName==='I'){
        e.target.parentElement.parentElement.remove();
        rebuildLocalStorage();
        checkUI();
    } else {
        //Something other than the X button was clicked
    }
}

function deleteAllItems(e){
    
    //item_list.innerHTML='';       //Hack

    while (item_list.firstChild) {
        item_list.removeChild(item_list.firstChild);
    }
    rebuildLocalStorage();
    checkUI();
}

function doFilter(e) {
    const txt = filter.value;
    const items = document.querySelectorAll('li');

    items.forEach((item, index)=> {
        if(item.textContent.indexOf(txt)>-1){
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

function doKeyDown(e){
    if (e.target.nodeName==='SPAN'){
        if (e.keyCode === 13 && !e.shiftKey){
            e.target.blur();
        }
    }
    rebuildLocalStorage();

}

function doDoubleClick(e){
    if (e.target.nodeName==='LI'){
        switch(e.target.style.borderRight){
            case '8px solid red':
                e.target.style.borderRight='8px solid green';    
                break;
            case '8px solid green':
                e.target.style.borderRight='8px solid blue';    
                break;
            case '8px solid blue':
                e.target.style.borderRight='8px solid gainsboro';    
                break;
            default:    
                e.target.style.borderRight='8px solid red';    
        }
        e.target.blur();
    }
}

function checkUI(){
    const items = document.querySelectorAll('li');
    if (items.length>0){
        document.querySelector('#clearAll').classList.remove('hidden');
    } else {
        document.querySelector('#clearAll').classList.add('hidden');
    }
}

function rebuildLocalStorage(){
    const itemsForStorage = [];
    const items = document.querySelectorAll('li');

    items.forEach((item) => {
        itemsForStorage.push(item.innerHTML);
    });

    localStorage.setItem('items', JSON.stringify(itemsForStorage));
}

function importLocalStorage(){
    const itemsFromStorage = JSON.parse(localStorage.getItem('items'));
    
    if(itemsFromStorage){
        itemsFromStorage.forEach((item) => {
            const newItem = document.createElement('li');
            newItem.setAttribute('draggable','true');
            newItem.innerHTML = item;
            item_list.appendChild(newItem);
        });
    }   
}

function doDragStart(e) {
  draggedItem = e.target;  
  e.dataTransfer.setData("text/html", e.target.outerHTML);
}

function doDragOver(e) {
  //cancel the drag  
  e.preventDefault();
 
  // Find the element the mouse is hovering directly over
  const siblings = [...item_list.querySelectorAll('li')];
  
  // Locate the next sibling element to insert before
  const nextSibling = siblings.find(sibling => {
    const box = sibling.getBoundingClientRect();
    // Check if the cursor is past the vertical midpoint of the sibling item
    return e.clientY <= box.top + box.height / 2;
  });
  
  // Insert the dragged item in its new position
  if (nextSibling) {
    item_list.insertBefore(draggedItem, nextSibling);
  } else {
    item_list.appendChild(draggedItem);
  }      
}

function doDragEnd(e) {
    draggedItem = null;
    rebuildLocalStorage();
}

window.onload = function() {
    importLocalStorage();
    checkUI();
}

btnAddtask.addEventListener('click',addItem)
btnAddHeading.addEventListener('click',addHeading)

item_list.addEventListener('click',deleteItem)
item_list.addEventListener('keydown',doKeyDown)
item_list.addEventListener('dblclick',doDoubleClick)

item_list.addEventListener('dragstart',doDragStart)
item_list.addEventListener("dragover", doDragOver)
item_list.addEventListener('dragend', doDragEnd);

clearButton.addEventListener('click',deleteAllItems)
filter.addEventListener('keyup',doFilter)




