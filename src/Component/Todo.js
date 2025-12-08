import React, { Component } from "react";

class Todo extends Component {
    constructor() {
        super();
        this.state = {
            tasks: [{ task: 'check mail', id: 1 }, { task: 'read artical', id: 2 }, { task: 'go to gym', id: 3 }],
            currTask: ''
        }
    }
    handleChange = (e) => {
        // console.log(e.target.value);
        this.setState({
            currTask: e.target.value
        })
    }
    handleSubmit = () => {
        this.setState({
            tasks: [...this.state.tasks, { task: this.state.currTask, id: this.state.tasks.length + 1 }],
            currTask: ''
        })
    }
    handleDelete = (id) => {
        let newArr = this.state.tasks.filter((taskObj) => {
            return taskObj.id != id
        })

        this.setState({
            tasks: [...newArr]
        })
    }

    render() {
        return (
            <div style={styles.container}>

                <h2 style={styles.heading}>To-Do App</h2>

                <div style={styles.inputBox}>
                    <input
                        type="text"
                        value={this.state.currTask}
                        onChange={this.handleChange}
                        style={styles.input}
                        placeholder="Add a new task..."
                    />

                    <button onClick={this.handleSubmit} style={styles.addBtn}>
                        Add
                    </button>
                </div>

                <ul style={styles.list}>
                    {this.state.tasks.map((taskObj) => (
                        <li key={taskObj.id} style={styles.listItem}>
                            <span>{taskObj.task}</span>

                            <button
                                onClick={() => this.handleDelete(taskObj.id)}
                                style={styles.deleteBtn}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        );
    }
}

const styles = {
    container: {
        width: "350px",
        margin: "40px auto",
        padding: "20px",
        borderRadius: "12px",
        background: "#f5f5f5",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        fontFamily: "Arial",
    },
    heading: {
        textAlign: "center",
        marginBottom: "20px",
    },
    inputBox: {
        display: "flex",
        gap: "10px",
    },
    input: {
        flex: 1,
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "16px",
    },
    addBtn: {
        padding: "10px 14px",
        background: "#4CAF50",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "14px",
    },
    list: {
        listStyle: "none",
        padding: 0,
        marginTop: "20px",
    },
    listItem: {
        background: "white",
        padding: "12px",
        marginBottom: "10px",
        borderRadius: "8px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        border: "1px solid #eee",
    },
    deleteBtn: {
        background: "#e53935",
        color: "white",
        border: "none",
        borderRadius: "8px",
        padding: "6px 10px",
        cursor: "pointer",
        fontSize: "13px",
    },
};


export default Todo;