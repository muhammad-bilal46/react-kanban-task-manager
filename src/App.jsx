import { useMemo, useState } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import Column from './components/Column'
import Modal from './components/Modal'
import { useKanbanStore } from './store/kanbanStore'
import { uid, formatDate } from './utils/helpers'

export default function App() {
  const { columns, tasks, columnOrder, addTask, moveTask, reorderWithinColumn, addColumn, reorderColumns, deleteTask } = useKanbanStore()
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState({ open:false, columnId:null, taskId:null })

  const columnData = useMemo(() => {
    return columnOrder.map(cid => ({
      column: columns[cid],
      tasks: columns[cid].taskIds.map(tid => tasks[tid]).filter(Boolean)
    }))
  }, [columns, tasks, columnOrder])

  const filteredColumnData = useMemo(() => {
    if(!query) return columnData
    const q = query.toLowerCase()
    return columnData.map(({column, tasks}) => ({
      column,
      tasks: tasks.filter(t => (t.content || '').toLowerCase().includes(q) || (t.label||'').toLowerCase().includes(q))
    }))
  }, [columnData, query])

  const onDragEnd = (result) => {
    const { destination, source, type } = result
    if(!destination) return
    if(type === 'TASK') {
      if (destination.droppableId === source.droppableId && destination.index === source.index) return
      if (destination.droppableId === source.droppableId) {
        reorderWithinColumn(source.droppableId, source.index, destination.index)
      } else {
        moveTask(source.droppableId, source.index, destination.droppableId, destination.index)
      }
    } else if (type === 'COLUMN') {
      if(destination.index === source.index) return
      reorderColumns(source.index, destination.index)
    }
  }

  return (
    <div className="min-h-screen p-6">
      <header className="max-w-7xl mx-auto mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Kanban — Milestone 2</h1>
        <p className="text-gray-500">Search, labels, due dates, add/rename/reorder columns, and confirm deletes.</p>
      </header>

      <div className="max-w-7xl mx-auto mb-4 flex items-center gap-4">
        <input placeholder="Search tasks or labels..." value={query} onChange={(e)=> setQuery(e.target.value)} className="flex-1 p-2 rounded-xl border outline-none" />
        <button onClick={()=> { const title = prompt('Column title') || 'New Column'; addColumn(title) }} className="px-4 py-2 rounded-xl bg-green-600 text-white">+ Column</button>
      </div>

      <main className="max-w-7xl mx-auto">
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="all-columns" direction="horizontal" type="COLUMN">
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps} className="flex gap-4 overflow-x-auto pb-6">
                {columnData.map((col, idx) => (
                  <Draggable key={col.column.id} draggableId={col.column.id} index={idx}>
                    {(prov) => (
                      <div ref={prov.innerRef} {...prov.draggableProps} {...prov.dragHandleProps} className="min-w-[300px]">
                        <Column
                          column={col.column}
                          tasks={filteredColumnData.find(c=>c.column.id===col.column.id)?.tasks || []}
                          onAddClick={() => {
                            const content = prompt('Task title') || 'New Task'
                            const dueDate = prompt('Due date (YYYY-MM-DD) — leave blank for none') || null
                            const label = prompt('Label (Design / Dev / Spec / Bug) — leave blank for none') || ''
                            addTask(col.column.id, { content, dueDate: dueDate || null, label: label || '' })
                          }}
                          onRequestDelete={(columnId, taskId) => setModal({ open:true, columnId, taskId })}
                        />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </main>

      <footer className="max-w-7xl mx-auto mt-8 text-sm text-gray-400">
        <p>Built with React + Vite, Tailwind, Zustand, and @hello-pangea/dnd. Data persists in localStorage.</p>
      </footer>

      <Modal open={modal.open} title="Confirm delete" onClose={()=> setModal({ open:false })}>
        <p>Are you sure you want to delete this task? This action cannot be undone.</p>
        <div className="mt-4 flex gap-2 justify-end">
          <button onClick={()=> setModal({ open:false })} className="px-3 py-1 rounded border">Cancel</button>
          <button onClick={()=> { deleteTask(modal.columnId, modal.taskId); setModal({ open:false }) }} className="px-3 py-1 rounded bg-red-600 text-white">Delete</button>
        </div>
      </Modal>
    </div>
  )
}
