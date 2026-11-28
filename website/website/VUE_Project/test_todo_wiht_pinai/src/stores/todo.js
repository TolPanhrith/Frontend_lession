import { defineStore } from "pinia";
import {ref} from 'vue';
export const userTodoStore=defineStore('todo',()=>{
    const todos = ref([]);

    function addtodostore(newtodo){
        if(newtodo.trim() === '') return;

        todos.value.push({
            id:Date.now(),
            text:newtodo
        });
    }

    function deleteTodo(id){
        todos.value = todos.value.filter(todo => todo.id !==id)
    }

    return{
        todos,
        addtodostore,
        deleteTodo
    }
})