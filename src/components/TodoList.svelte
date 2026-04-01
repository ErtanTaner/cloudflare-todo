<script lang="ts">
    import type { Todo } from "$types/Todo.svelte";

    let {
        todos,
        clearTodos,
        deleteTodo,
        readTodo,
        loadTodo,
    }: {
        todos: Todo[];
        clearTodos: () => void;
        deleteTodo: (id: string) => void;
        readTodo: (id: string) => void;
        loadTodo: (id: string) => void;
    } = $props();
</script>

<section>
    <button onclick={() => clearTodos()}>Reset todos</button>
    <h2>Todos</h2>
    <ul>
        {#each todos as todo (todo.id)}
            <li>
                {todo.name}
                <button onclick={() => deleteTodo(todo.id)}>X</button>
                <button onclick={() => readTodo(todo.id)}>O</button>
                <button onclick={() => loadTodo(todo.id)}>E</button>
            </li>
        {/each}
    </ul>
</section>

<style>
    ul {
        li {
            color: red;
        }
    }
</style>
