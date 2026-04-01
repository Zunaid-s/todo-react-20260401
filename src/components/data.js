let counter = 1;
let database = [];

export function getData() {
    return database;
}
export function addData(todo) {
    database.push({id:counter,task:todo});
    counter++
}

export function deleteData(id) {
    database = database.filter(item => item.id !== id);
}