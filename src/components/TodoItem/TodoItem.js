import './TodoItem.css';
import { CompleteIcon } from '../CompleteIcon/CompleteIcon';
import { DeleteIcon } from '../DeleteIcon/DeleteIcon';

function TodoItem({text, completed, onComplete, onDelete}) {
    return (
      <li className="TodoItem">
        {/* <span 
          className={
            `Icon Icon-check 
            ${completed && "Icon-check--active"}`
          }
          onClick={onComplete}
          >O</span> */}
        <CompleteIcon />
        <p className={`TodoItem-p ${completed && "TodoItem-p--complete"}`}>{text}</p>
        <DeleteIcon />
        {/* <span 
          className="Icon Icon-delete"
          onClick={onDelete}
          >X</span> */}
          
      </li>
    );
}

export { TodoItem };

