export default class Repositorio {

    constructor(){
        this.tasks = [{
            id: 1,
            descricao: "estudar express",
            done: false 
        }]
        this.nextID = 2
    }

    //Create
    creatTask(data) {
        const newTask = {
            id: this.nextID++,
            descricao: data.descricao,
            done: data.done
        }
        this.tasks.push(newTask)

        return newTask;
    }
    //Read
    readTask() {
        return this.tasks
    }

    //Update
    updateTask(id, data) {
        const task = this.tasks.find(t => t.id === id)

        if(task === undefined)
            throw "Tarefa não encontrada"
        
        task.descricao = data.descricao ?? task.descricao
        task.done = data.done ?? task.done

        return task
    }

    //Delete
    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id)
    }
}