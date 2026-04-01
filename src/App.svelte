<script lang="ts">
    import Footer from "./components/Footer.svelte";
    import Form from "./components/Form.svelte";
    import Header from "./components/Header.svelte";
    import TodoList from "./components/TodoList.svelte";
    import { CTodo, type Todo } from "./types/Todo.svelte";

    let todos = $state<Todo[]>([]);
    let formData = new CTodo();

    const updateTodo = () => {
        const updated = formData.snapshot();
        todos = todos.map(t => {
            if (t.id === updated.id) {
                t = updated;
            }
            return t;
        });
    };

    $inspect(formData).with(console.trace);
    $inspect(todos).with(console.trace);
</script>

<Header />
<main>
    <Form {todos} {formData} {updateTodo} />
    <TodoList
        {todos}
        clearTodos={() => (todos.length = 0)}
        deleteTodo={id =>
            todos.splice(
                todos.findIndex(t => t.id === id),
                1,
            )}
        readTodo={id => console.log(todos.find(t => t.id === id))}
        loadTodo={id => formData.load(todos.find(t => t.id === id)!)}
    />
</main>
<Footer />

<style>
    main {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: auto;
        flex: 1;
        justify-content: center;
        align-items: center;
        gap: 30px;
    }
</style>
