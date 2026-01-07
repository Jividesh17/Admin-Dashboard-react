import React from 'react'
import {Header} from '../../components'
import LineChart from '../../components/Charts/LineChart'

const Line = () => {


  return (
      <div className="m-4 md:10 mt-24 p-10 bg-white dark:bg-(--secondary-dark-bg) rounded-3xl">

      <Header category='Line' title='Project Cost Breakdown' />
      <div className='w-full'>
          <LineChart />
      </div>
    </div>
  )
}


  // console.log('--secondary-dark-bg:', getComputedStyle(document.documentElement).getPropertyValue('--secondary-dark-bg'));



export default Line