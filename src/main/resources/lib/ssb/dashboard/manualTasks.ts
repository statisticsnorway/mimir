import { hasRole, getUser } from '/lib/xp/auth'
import { run } from '/lib/xp/context'
import { get as getTask, list as listTasks, submitTask, type TaskInfo } from '/lib/xp/task'
import { type Socket } from '/lib/wsUtil'
import { cronContext } from '/lib/ssb/cron/cron'

type ManualTask = {
  // Task descriptor name, same as the folder under /tasks
  id: string
  label: string
  confirm: string
}

// To make a new task launchable from the dashboard, add an entry here
const MANUAL_TASKS: ManualTask[] = [
  {
    id: 'clearPartsCache',
    label: 'Tøm utvalgte part-cacher',
    confirm: 'Tømme utvalgte part-cacher?',
  },
  {
    id: 'updateFrontpageKeyfigures',
    label: 'Oppdater nøkkeltall på forsiden',
    confirm: 'Oppdatere nøkkeltall på forsiden?',
  },
  {
    id: 'updateCalculator',
    label: 'Oppdater kalkulatorer',
    confirm: 'Oppdatere kalkulatorer?',
  },
]

const ACTIVE_STATES = ['WAITING', 'RUNNING']

function isActive(task: TaskInfo): boolean {
  return ACTIVE_STATES.includes(task.state)
}

function nameMatches(task: TaskInfo, id: string): boolean {
  return task.name === id || task.name.endsWith(`:${id}`)
}

export function setupHandlers(socket: Socket): void {
  socket.on('manual-tasks-list', () => {
    socket.emit(
      'manual-tasks-list-result',
      hasRole('system.admin') ? MANUAL_TASKS.map(({ id, label, confirm }) => ({ id, label, confirm })) : []
    )
  })

  socket.on('manual-task-launch', (id: string) => {
    const task = MANUAL_TASKS.find((t) => t.id === id)
    if (!task || !hasRole('system.admin')) return

    const running = listTasks().find((t) => isActive(t) && nameMatches(t, id))
    if (running) {
      socket.emit('manual-task-status', {
        id,
        taskId: running.id,
        state: running.state,
        info: `Kjører allerede: ${running.description || running.name}`,
        blocked: true,
      })
      return
    }

    log.info(`Manual task ${id} launched from dashboard by ${getUser()?.key}`)
    // Run as cronjob user, same as the scheduled launch of these tasks
    const taskId = run(cronContext, () => submitTask({ descriptor: id }))
    socket.emit('manual-task-status', { id, taskId, state: 'WAITING', info: '' })
  })

  socket.on('manual-task-status-request', ({ id, taskId }: { id: string; taskId: string }) => {
    if (!hasRole('system.admin')) return
    const info = getTask(taskId)
    socket.emit('manual-task-status', {
      id,
      taskId,
      // A finished task is eventually removed from the task list
      state: info?.state ?? 'FINISHED',
      info: info?.progress?.info ?? '',
    })
  })
}
