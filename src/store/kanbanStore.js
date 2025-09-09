import { create } from 'zustand'
import { uid } from '../utils/helpers'

const persistKey = 'kanban-state-v2'

const loadState = () => {
  try {
    const raw = localStorage.getItem(persistKey)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

const saveState = (state) => {
  try { localStorage.setItem(persistKey, JSON.stringify(state)) } catch {}
}

const initialState = {
  columns: {
    col1: { id: 'col1', title: 'To Do', taskIds: ['t1','t2'] },
    col2: { id: 'col2', title: 'In Progress', taskIds: ['t3'] },
    col3: { id: 'col3', title: 'Done', taskIds: [] }
  },
  columnOrder: ['col1','col2','col3'],
  tasks: {
    t1: { id: 't1', content: 'Wireframe the UI', dueDate: null, label: 'Design' },
    t2: { id: 't2', content: 'Define data model', dueDate: null, label: 'Spec' },
    t3: { id: 't3', content: 'Set up project scaffolding', dueDate: null, label: 'Dev' },
  }
}

export const useKanbanStore = create((set, get) => ({
  ...(loadState() ?? initialState),

  addTask: (columnId, { content='New Task', dueDate=null, label='' } = {}) => set(state => {
    const id = uid('t')
    const newTask = { id, content, dueDate, label }
    const newTasks = { ...state.tasks, [id]: newTask }
    const newColumns = {
      ...state.columns,
      [columnId]: { ...state.columns[columnId], taskIds: [id, ...state.columns[columnId].taskIds] }
    }
    const next = { ...state, tasks: newTasks, columns: newColumns }
    saveState(next)
    return next
  }),

  editTask: (taskId, patch) => set(state => {
    const existing = state.tasks[taskId] || {}
    const newTasks = { ...state.tasks, [taskId]: { ...existing, ...patch } }
    const next = { ...state, tasks: newTasks }
    saveState(next)
    return next
  }),

  deleteTask: (columnId, taskId) => set(state => {
    const newCols = { ...state.columns }
    newCols[columnId] = { ...newCols[columnId], taskIds: newCols[columnId].taskIds.filter(id => id !== taskId) }
    const newTasks = { ...state.tasks }
    delete newTasks[taskId]
    const next = { ...state, columns: newCols, tasks: newTasks }
    saveState(next)
    return next
  }),

  moveTask: (sourceCol, sourceIdx, destCol, destIdx) => set(state => {
    const startIds = Array.from(state.columns[sourceCol].taskIds)
    const [moved] = startIds.splice(sourceIdx, 1)
    const finishIds = Array.from(state.columns[destCol].taskIds)
    finishIds.splice(destIdx, 0, moved)

    const newColumns = {
      ...state.columns,
      [sourceCol]: { ...state.columns[sourceCol], taskIds: startIds },
      [destCol]: { ...state.columns[destCol], taskIds: finishIds }
    }
    const next = { ...state, columns: newColumns }
    saveState(next)
    return next
  }),

  reorderWithinColumn: (colId, startIdx, endIdx) => set(state => {
    const newTaskIds = Array.from(state.columns[colId].taskIds)
    const [removed] = newTaskIds.splice(startIdx,1)
    newTaskIds.splice(endIdx,0,removed)
    const newColumns = { ...state.columns, [colId]: { ...state.columns[colId], taskIds: newTaskIds } }
    const next = { ...state, columns: newColumns }
    saveState(next)
    return next
  }),

  addColumn: (title='New Column') => set(state => {
    const id = uid('col')
    const newColumns = { ...state.columns, [id]: { id, title, taskIds: [] } }
    const next = { ...state, columns: newColumns, columnOrder: [...state.columnOrder, id] }
    saveState(next)
    return next
  }),

  editColumnTitle: (colId, title) => set(state => {
    const newColumns = { ...state.columns, [colId]: { ...state.columns[colId], title } }
    const next = { ...state, columns: newColumns }
    saveState(next)
    return next
  }),

  reorderColumns: (startIdx, endIdx) => set(state => {
    const newOrder = Array.from(state.columnOrder)
    const [removed] = newOrder.splice(startIdx,1)
    newOrder.splice(endIdx,0,removed)
    const next = { ...state, columnOrder: newOrder }
    saveState(next)
    return next
  }),

}))
