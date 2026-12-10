import { Component } from "react"
import s from "./TaskList.module.css"
import { nanoid } from "nanoid"





export class TaskList extends Component{

  tasks = [
    {id: 1, text: "Go for a walk"},
    {id: 2, text: "Call my friend"},
    {id: 3, text: "Clean my room"},
    {id: 4, text: "Read a book"}
  ]

    deleteTask = (id) => {
      this.tasks = this.tasks.filter(task => task.id !== id)
      this.forceUpdate()
    }

    addTask = () => {
      const input = document.getElementById("taskInput");
      const text = input.value.trim()
      if (!text) {
        return
      }
      this.tasks.push({ id: nanoid(), text: text })
      input.value = ""
      this.forceUpdate()
    }

    render() {
        return (
          <>
            <div className={s.container}> 
              <input
                id="taskInput"
                name="text"
                type="text"
                className={s.input}
              />
              <button onClick={this.addTask} className={s.addBtn}>
                Add
              </button>
            </div>
            <ul className={s.list}>
              {this.tasks.map(({ id, text }) => (
                <li className={s.elem} key={id}>
                  {text}
                  <button
                    className={s.deleteBtn}
                    onClick={() => this.deleteTask(id)}
                  >
                    X
                  </button>
                </li>
              ))}
            </ul>
          </>
        );
    }
}