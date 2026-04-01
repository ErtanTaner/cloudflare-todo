export type Todo = {
    id: string;
    name: string;
    desc: string;
    done: boolean;
};

export class CTodo {
    #id = $state<string | undefined>(undefined);
    #name = $state("");
    #desc = $state("");
    #done = $state(false);

    public get id(): string | undefined {
        return this.#id;
    }

    public get name(): string {
        return this.#name;
    }

    public set name(value) {
        this.#name = value;
    }

    public get desc(): string {
        return this.#desc;
    }

    public set desc(value) {
        this.#desc = value;
    }

    public get done(): boolean {
        return this.#done;
    }

    public set done(value) {
        this.#done = value ?? false;
    }

    public reset(): void {
        this.#id = undefined;
        this.name = "";
        this.desc = "";
        this.done = false;
    }

    public load(todo: Todo) {
        this.#id = todo.id;
        this.name = todo.name;
        this.desc = todo.desc;
        this.done = todo.done;
    }

    public snapshot(): Todo {
        return {
            id: this.#id ?? crypto.randomUUID(),
            name: this.name,
            desc: this.desc,
            done: this.done,
        };
    }
}
