import { Droppable } from '@hello-pangea/dnd'
import TaskCard from './TaskCard'
import { useState } from 'react'
import { useKanbanStore } from '../store/kanbanStore'
import { FiPlus } from 'react-icons/fi'

export default function Column({ column, tasks, onAddClick, onRequestDelete }) {
  const editColumnTitle = useKanbanStore(s => s.editColumnTitle)
  const [title, setTitle] = useState(column.title)

  return (
    <div className="flex flex-col rounded-2xl bg-gray-50 border border-gray-200 p-3 min-h-[60vh]">
      <div className="flex items-center justify-between mb-3 gap-2">
        <input value={title} onBlur={() => editColumnTitle(column.id, title)} onChange={(e)=> setTitle(e.target.value)} className="font-semibold text-gray-700 bg-transparent outline-none" />
        <div className="flex items-center gap-2">
          <button onClick={onAddClick} className="text-sm px-3 py-1 rounded-xl bg-indigo-600 text-white hover:opacity-90 flex items-center gap-2">
            <FiPlus /> Add
          </button>
        </div>
      </div>

      <Droppable droppableId={column.id} type="TASK">
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={
              'flex-1 space-y-3 transition-colors p-1 rounded ' +
              (snapshot.isDraggingOver ? 'bg-indigo-50' : '')
            }
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} columnId={column.id} onRequestDelete={onRequestDelete} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}
