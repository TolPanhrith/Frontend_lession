<template>
    <div class="max-w-sm border mt-4 m-auto rounded-sm">
        <h1 class="text-center">Todo</h1>
        <input v-model="newtodo" type="text" class="border p-2 ms-3 mt-3 w-80 mb-3" placeholder="Enter Something...">
        <button class="bg-blue-600 rounded-lg text-white w-10 h-8 ml-2  hover:bg-blue-900" @click="handAddStore">Add</button>
        <div >
            <ul>
                <div v-for="item in todo.todos" :key="item.id" class="flex justify-between border-b m-3">
                    <li>{{ item.text }}</li>
                    <button class="bg-red-600 rounded-lg mb-1 text-white w-13 h-8 ml-2" @click="todo.deleteTodo(item.id)" >Delete</button>
                </div>
            </ul>
        </div>
    </div>
</template>

<script setup>
import { userTodoStore } from '@/stores/todo';
import {ref} from 'vue';
    const todo=userTodoStore();
    const newtodo=ref('')
    function handAddStore(){
        todo.addtodostore(newtodo.value)
        newtodo.value = ''
    }
</script>

<style lang="scss" scoped>

</style>