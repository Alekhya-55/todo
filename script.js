let arr=[
    "WAKE UP AT 6AM",
    "STUDY",
    "ATTEND CLASSES",
    "MEET FRIENDS"
]


function display(){
    let trs="";
    for(let ind in arr){
        trs+=`
        <tr>
            <td>${arr[ind]}</td>
            <td>
                <button  onclick="deleteTask(${ind});" class='btn'><i class="fa-solid fa-delete-left"></i></button>
            </td>
            <td>
                <button  onclick="editTask(${ind});" class='btn'><i class="fa-regular fa-pen-to-square"></i></button>
            </td>
        </tr>
    `
    }
    let table=`
        <table spacing='1' padding='10px' width='50%'>
            ${trs}
        </table>
    `
    // console.log(table);
    let refElem=document.getElementById("ref");
    refElem.innerHTML=table;
}


display();


function deleteTask(index){
    let res=confirm("want to delete?");
    if(res==false){
        return;
    }
    arr.splice(index,1);
    display();
}


function editTask(index){
    let task=prompt("enter task");
    if(task==null){
        return;
    }
    arr[index]=task;
    display();
}


function addTask(){
    let textBoxElem=document.getElementById("textBox");
    let task=textBoxElem.value;
    arr.push(task);
    display();
    textBoxElem.value="";
}
