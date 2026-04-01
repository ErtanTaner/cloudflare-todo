<script lang="ts">
    import type { Todo, CTodo } from "$types/Todo.svelte";

    let {
        todos,
        formData,
        updateTodo,
    }: { todos: Todo[]; formData: CTodo; updateTodo: () => void } = $props();

    const submit = (e: SubmitEvent) => {
        e.preventDefault();

        if (formData.id) {
            updateTodo();
        } else todos.push(formData.snapshot());
        formData.reset();
    };
</script>

<form method="POST" onsubmit={submit}>
    <label><input type="text" bind:value={formData.name} />Name</label>
    <label><input type="text" bind:value={formData.desc} />Description</label>
    <label><input type="checkbox" bind:checked={formData.done} />Done</label>
    <button type="submit">Submit</button>
</form>

<style>
    form {
        margin-top: 50px;
        display: flex;
        flex-direction: column;
        max-width: fit-content;
    }
</style>
