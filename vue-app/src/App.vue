<template>
  <div class="vue-app">
    <header class="app-header">
      <h1>Vue 子应用</h1>
      <p>这是一个使用 Vue 3 + Vite 构建的微服务子应用</p>
    </header>
    
    <main class="app-main">
      <div class="feature-section">
        <h2>功能演示</h2>
        
        <div class="counter">
          <p>计数器: {{ count }}</p>
          <button @click="increment">增加</button>
          <button @click="decrement">减少</button>
          <button @click="reset">重置</button>
        </div>
        
        <div class="todo-section">
          <h3>待办事项</h3>
          <div class="todo-input">
            <input 
              v-model="newTodo" 
              @keyup.enter="addTodo" 
              placeholder="输入待办事项..."
            >
            <button @click="addTodo">添加</button>
          </div>
          <ul class="todo-list">
            <li v-for="(todo, index) in todos" :key="index" class="todo-item">
              <span :class="{ completed: todo.completed }">{{ todo.text }}</span>
              <button @click="toggleTodo(index)">{{ todo.completed ? '取消完成' : '完成' }}</button>
              <button @click="removeTodo(index)">删除</button>
            </li>
          </ul>
        </div>
        
        <div class="info">
          <h3>应用信息</h3>
          <ul>
            <li>技术栈: Vue 3 + TypeScript</li>
            <li>构建工具: Vite</li>
            <li>端口: 3002</li>
            <li>状态: 已加载</li>
          </ul>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
const newTodo = ref('')
const todos = ref<Array<{ text: string; completed: boolean }>>([])

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const reset = () => {
  count.value = 0
}

const addTodo = () => {
  if (newTodo.value.trim()) {
    todos.value.push({
      text: newTodo.value.trim(),
      completed: false
    })
    newTodo.value = ''
  }
}

const toggleTodo = (index: number) => {
  todos.value[index].completed = !todos.value[index].completed
}

const removeTodo = (index: number) => {
  todos.value.splice(index, 1)
}
</script>

<style scoped>
.vue-app {
  min-height: 100vh;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.app-header {
  text-align: center;
  padding: 40px 20px;
  background: rgba(0, 0, 0, 0.2);
}

.app-header h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.app-header p {
  font-size: 1.2rem;
  opacity: 0.9;
}

.app-main {
  padding: 40px 20px;
  max-width: 800px;
  margin: 0 auto;
}

.feature-section {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 30px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.feature-section h2 {
  text-align: center;
  margin-bottom: 30px;
  font-size: 1.8rem;
}

.counter {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
}

.counter p {
  font-size: 1.5rem;
  margin-bottom: 15px;
}

.counter button {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 8px 16px;
  margin: 0 5px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.counter button:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.todo-section {
  margin-bottom: 30px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
}

.todo-section h3 {
  margin-bottom: 15px;
}

.todo-input {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.todo-input input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.todo-input input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

.todo-input button {
  background: #4ecdc4;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
}

.todo-list {
  list-style: none;
  padding: 0;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.todo-item:last-child {
  border-bottom: none;
}

.todo-item span.completed {
  text-decoration: line-through;
  opacity: 0.6;
}

.todo-item button {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 4px 8px;
  margin-left: 5px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8rem;
}

.info {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 20px;
}

.info h3 {
  margin-bottom: 15px;
}

.info ul {
  list-style: none;
  padding: 0;
}

.info li {
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.info li:last-child {
  border-bottom: none;
}
</style>