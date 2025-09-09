import { Draggable } from '@hello-pangea/dnd'
import { useState } from 'react'
import { useKanbanStore } from '../store/kanbanStore'
import { formatDate } from '../utils/helpers'
import { FiTrash2 } from 'react-icons/fi'

export default function TaskCard({ task, index, columnId, onRequestDelete }) {
  const editTask = useKanbanStore(s => s.editTask)
  const [editing, setEditing] = useState(false)

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={
            'rounded-2xl bg-white p-3 shadow-sm border border-gray-200 ' +
            (snapshot.isDragging ? 'ring-2 ring-indigo-400' : '')
          }
        >
          <div className="flex items-start justify-between gap-2">
            <textarea
              value={task.content}
              onChange={(e) => editTask(task.id, { content: e.target.value })}
              className="w-full resize-none outline-none bg-transparent text-gray-800"
              rows={2}
            />
            <button onClick={() => onRequestDelete(columnId, task.id)} title="Delete" className="text-gray-400 hover:text-red-500">
              <FiTrash2 />
            </button>
          </div>

          <div className="mt-2 flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-xs bg-gray-100">{task.label || 'No label'}</span>
              <span className="text-xs opacity-70">{task.dueDate ? formatDate(task.dueDate) : ''}</span>
            </div>
            <span className="text-gray-400">#{task.id.slice(-4)}</span>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            <label className="flex items-center gap-2">
              <input type="date" value={task.dueDate || ''} onChange={(e)=> editTask(task.id, { dueDate: e.target.value || null })} className="text-xs" />
              <span className="opacity-70">Due</span>
            </label>
            <select value={task.label || ''} onChange={(e)=> editTask(task.id, { label: e.target.value })} className="text-xs">
              <option value="">No label</option>
              <option>Design</option>
              <option>Dev</option>
              <option>Spec</option>
              <option>Bug</option>
            </select>
          </div>
        </div>
      )}
    </Draggable>
  )
}
