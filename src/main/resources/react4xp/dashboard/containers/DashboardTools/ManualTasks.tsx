import React, { useContext, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Alert, Col, Row } from 'react-bootstrap'
import { RefreshCw } from 'react-feather'
import { Button } from '@statisticsnorway/ssb-component-library'
import { selectManualTasks, selectManualTaskRuns } from '/react4xp/dashboard/containers/HomePage/selectors'
import { launchManualTask, requestManualTaskStatus } from '/react4xp/dashboard/containers/HomePage/actions'
import { WebSocketContext } from '/react4xp/dashboard/utils/websocket/WebsocketProvider'

const POLL_INTERVAL_MS = 2000
const isActive = (run) => run && ['WAITING', 'RUNNING'].includes(run.state)

const STATE_TEXT = {
  WAITING: 'Venter',
  RUNNING: 'Kjører',
  FINISHED: 'Ferdig',
  FAILED: 'Feilet',
}

export function ManualTasks() {
  const io = useContext(WebSocketContext)
  const tasks = useSelector(selectManualTasks)
  const runs = useSelector(selectManualTaskRuns)

  // Poll status of every launched task until it finishes
  useEffect(() => {
    const active = Object.values(runs).filter(isActive)
    if (active.length === 0) return undefined
    const timer = setInterval(
      () => active.forEach((run: { id: string; taskId: string }) => requestManualTaskStatus(io, run.id, run.taskId)),
      POLL_INTERVAL_MS
    )
    return () => clearInterval(timer)
  }, [runs])

  function launch(task) {
    if (window.confirm(task.confirm)) launchManualTask(io, task.id)
  }

  return (
    <>
      {tasks.map((task) => {
        const run = runs[task.id]
        const running = isActive(run)
        return (
          <React.Fragment key={task.id}>
            <Row className='mb-1'>
              <Col>
                <Button
                  primary
                  className='w-100 d-flex justify-content-center'
                  onClick={() => launch(task)}
                  disabled={running}
                >
                  <div>
                    {running ? <span className='spinner-border spinner-border-sm' /> : <RefreshCw size={20} />}{' '}
                    <span>{task.label}</span>
                  </div>
                </Button>
              </Col>
            </Row>
            <Row>
              <Col>
                <Alert variant={run?.state === 'FAILED' || run?.blocked ? 'warning' : 'info'} show={!!run}>
                  {run && (
                    <>
                      <h5 className='alert-heading'>{task.label}</h5>
                      {STATE_TEXT[run.state] ?? run.state}
                      {run.info ? `: ${run.info}` : ''}
                      {run.taskId ? ` (task ${run.taskId})` : ''}
                    </>
                  )}
                </Alert>
              </Col>
            </Row>
          </React.Fragment>
        )
      })}
    </>
  )
}
