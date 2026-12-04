import React from 'react'
import { Col, Container, Row, Tab, Tabs } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import { StatRegDashboard } from '/react4xp/dashboard/containers/StatRegDashboard'
import {
  selectDashboardOptions,
  selectIsConnected,
  selectServerTime,
  selectServerTimeReceived,
} from '/react4xp/dashboard/containers/HomePage/selectors'
import { ConnectionBadge } from '/react4xp/dashboard/components/ConnectionBadge'
import { DataSources } from '/react4xp/dashboard/containers/DataSources'
import { Statistics } from '/react4xp/dashboard/containers/Statistics'
import DashboardTools from '/react4xp/dashboard/containers/DashboardTools'
import Jobs from '/react4xp/dashboard/containers/Jobs'
import { ServerTime } from '/react4xp/dashboard/components/ServerTime'
import ConnectionTimeoutModal from '../../components/ConnectionTimeoutModal'

export function HomePage() {
  const isConnected = useSelector(selectIsConnected)
  const serverTime = useSelector(selectServerTime)
  const serverTimeReceived = useSelector(selectServerTimeReceived)
  const dashboardOptions = useSelector(selectDashboardOptions)

  function createDatasourcesTab() {
    if (dashboardOptions.dataSources || dashboardOptions.statisticRegister) {
      return (
        <Tab eventKey='queries' title='Spørringer'>
          {dashboardOptions.dataSources && <DataSources />}
          {dashboardOptions.statregRefresh && dashboardOptions.statisticRegister && <StatRegDashboard />}
        </Tab>
      )
    }
  }

  function createStatisticsTab() {
    if (dashboardOptions.statistics || dashboardOptions.dashboardTools || dashboardOptions.dashboardTools) {
      return (
        // Never used on mobile: keep two columns side by side, the main column shrinks (minWidth 0) instead of wrapping
        <Row className='flex-nowrap'>
          <Col style={{ minWidth: 0 }}>
            {dashboardOptions.statistics && <Statistics />}
            {dashboardOptions.jobLogs && <Jobs />}
          </Col>
          {dashboardOptions.dashboardTools && (
            <Col className='col-auto pl-4' style={{ width: '26rem' }}>
              <DashboardTools />
            </Col>
          )}
        </Row>
      )
    }
  }

  return (
    <Container fluid className='px-5'>
      <div className='dashboard-info d-flex p-2'>
        <ServerTime serverTime={serverTime} serverTimeReceived={serverTimeReceived} />
        <ConnectionBadge isConnected={isConnected} />
        <ConnectionTimeoutModal isConnected={isConnected} />
      </div>
      {dashboardOptions.showAlert && (
        <div className='pb-4'>
          <div
            className='p-4 text-center align-items-center fs-4 border border-dark rounded-3 text-white'
            style={{ backgroundColor: '#DC3400' }} /* $ssb-red-3 */
          >
            Vedlikehold på gang. Tjenesten kan ikke brukes mellom kl 12-13 tirsdag 10. november 2026.
          </div>
        </div>
      )}
      <Tabs defaultActiveKey='statistics'>
        <Tab eventKey='statistics' title='Statistikker'>
          <Container fluid className='p-0'>
            {createStatisticsTab()}
          </Container>
        </Tab>
        {createDatasourcesTab()}
      </Tabs>
    </Container>
  )
}
