'use client'
import { useState, useRef } from 'react'
import TimeFilter from '@/Component/TimeFilter'
import AumCard from '@/Component/AumCard'
import StatCard from '@/Component/StatCard'
import ClientsBubble from '@/Component/ClientsBubble'
import SipChart from '@/Component/SipChart'
import MonthlyMisChart from '../Component/MonthlyMisChart'


export default function DashboardPage() {
  const [range, setRange] = useState(7)
  const containerRef = useRef(null)

  return (
    <div ref={containerRef}>
      <h1 className="text-2xl font-bold mb-4">Financial Dashboard</h1>
      <TimeFilter selected={range} onChange={setRange} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <AumCard title="AUM" data={{ value: '12.19 Cr', mom: '+0.77%' }} />
        <AumCard title="SIP" data={{ value: '2.45 Cr', mom: '+1.20%' }} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mt-4">
        <StatCard title="Purchases" value="100" sub="INR" />
        <StatCard title="Redemptions" value="50" sub="INR" />
        <StatCard title="Rejected" value="5" sub="INR" />
        <StatCard title="SIP Rejections" value="3" sub="INR" />
        <StatCard title="New SIP" value="20" sub="INR" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <ClientsBubble loading={false} />
        <SipChart filter={range} />
        <MonthlyMisChart />
      </div>
    </div>
  )
}
