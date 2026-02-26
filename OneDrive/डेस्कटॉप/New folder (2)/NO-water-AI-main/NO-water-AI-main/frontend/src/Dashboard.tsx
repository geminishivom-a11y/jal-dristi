import React, { useEffect, useState } from 'react';
import './styles.css';
import { getDashboardDataExtended } from './api';

export default function Dashboard(){
  const [data, setData] = useState<any>(null)

  useEffect(()=>{
    let mounted = true
    const load = async ()=>{
      try{
        const j = await getDashboardDataExtended()
        if(mounted) setData(j)
      }catch(e){
        if(mounted) setData({error: 'failed'})
      }
    }
    load()
    const t = setInterval(load, 8000)
    return ()=>{ mounted=false; clearInterval(t) }
  },[])

  return (
    <div className="page">
      <div className="grid">
        <section className="card glass map-card neon-blue">
          <h3>Global Task Migration Map</h3>
          <div className="map-placeholder">
            {/* Interactive map visualization */}
            <div className="map-blob" style={{left: '15%', top: '25%'}}></div>
            <div className="map-blob" style={{left: '65%', top: '35%'}}></div>
            <div className="map-blob" style={{left: '40%', top: '65%'}}></div>
            <div className="connection" style={{left: '25%', top: '30%'}}></div>
            <div className="connection" style={{left: '55%', top: '50%'}}></div>
          </div>
          <div className="map-legend">
            <div className="legend-item"><span className="legend-color" style={{backgroundColor: '#10B981'}}></span> Low Water Stress</div>
            <div className="legend-item"><span className="legend-color" style={{backgroundColor: '#F59E0B'}}></span> Medium Water Stress</div>
            <div className="legend-item"><span className="legend-color" style={{backgroundColor: '#EF4444'}}></span> High Water Stress</div>
          </div>
        </section>

        <aside className="card glass stats">
          <h3>Real-Time Metrics</h3>
          <div className="metric">
            <div className="k">Vulnerability</div>
            <div className="v neon-orange">{data?.vuln_score ?? '—'}</div>
          </div>
          <div className="metric">
            <div className="k">AQI</div>
            <div className="v neon-green">{data?.aqi ?? '—'}</div>
          </div>
          <div className="metric">
            <div className="k">Cooling (kW)</div>
            <div className="v neon-blue">{data?.cooling ?? '—'}</div>
          </div>
          <div className="metric">
            <div className="k">ML Model</div>
            <div className={`v ${data?.ml_model_loaded ? 'neon-green' : 'neon-orange'}`}>{data?.ml_model_loaded ? 'READY' : 'OFFLINE'}</div>
          </div>
          <div className="metric">
            <div className="k">AI Status</div>
            <div className={`v ${data?.gemini_api_ready ? 'neon-green' : 'neon-orange'}`}>{data?.gemini_api_ready ? 'ACTIVE' : 'CONFIGURE'}</div>
          </div>
          <div className="metric">
            <div className="k">Water Conservation</div>
            <div className="v neon-blue">{data?.water_conservation_score ? data.water_conservation_score.toFixed(1) : '—'}/10</div>
          </div>
          <div style={{marginTop:12}}>
            <button className="btn" onClick={() => window.location.href='/task-transfer'}>Migrate Tasks</button>
          </div>
        </aside>
      </div>
    </div>
  )
}
