import './CreateTodoBottom.css';

function CreateTodoBottom() {
    return (
        <button className="CreateTodoButton"
            onClick={
                (event) => {
                    console.log('Click essn + !')
                    console.log(event)
                    console.log(event.target)
                }
            }
        >+</button>
    );
}

export { CreateTodoBottom };