"use client"
import React, {useEffect} from 'react'
import { useTheme } from 'next-themes'

function Dashboard() {
    const { setTheme } = useTheme()
    const [selectedMonth, setSelectedMonth] = useState();
    const [selectedGrade, setSelectedGrade] = useState();
    useEffect(()=>{
        setTheme('light')
    },[])
  return (
    <div  className="p-10">
      <h2 className='font-bold text-2xl'>Dashboard</h2>
      <div>
        <MonthSelection selectedMonth={setSelectedMonth}/>
        <GradeSelect selectedGrade={setSelectedGrade}/>
      </div>

      <div>

      </div>
    </div>
  )
}

export default Dashboard