import { Component } from "react"
import s from "./TaskList.module.css"
import { nanoid } from "nanoid"

let tasks = [
    {id: 1, text: "Go for a walk"},
    {id: 2, text: "Call my friend"},
    {id: 3, text: "Clean my room"},
    {id: 4, text: "Read a book"}
]



export class TaskList extends Component{

    handleBtnClick = (id) => {
      // tasks.splice(id - 1, 1)
      const newTasks = tasks.filter(task => task.id !== id)
        
        console.log(tasks);
        const ul = document.querySelector("ul");
        ul.innerHTML = ""
        newTasks.map((task) =>
          ul.insertAdjacentHTML(
            "beforeend",
            (<li key={task.id}>
                    {task.text}
                    <button onClick={() => this.handleBtnClick(task.id)}>X</button>
            </li>)
          ),
        );
        console.log(ul);
        
    }

    handleSubmit = (event) => {
      event.preventDefault()
      const text = event.target.elements.text.value 
      tasks.push({ id: nanoid(), text: text })
      event.target.elements.text.value = ""
        console.log(tasks);
        
    }

    render() {
        return (
          <>
            <form onSubmit={this.handleSubmit} className={s.container}>
                <input name="text" type="text" className={s.input} />
                <button className={s.addBtn}>Add</button>
            </form>
            <ul className={s.list}>
              {tasks.map(({ id, text }) => (
                <li className={s.elem} key={id}>
                  {text}
                  <button
                    className={s.deleteBtn}
                    onClick={() => this.handleBtnClick(id)}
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