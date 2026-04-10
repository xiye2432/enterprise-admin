import { statsSummary } from '../data/mock'

export function StatisticsPage() {
  const s = statsSummary()
  const maxBar = Math.max(...s.trend.map((t) => t.value), 1)

  return (
    <section className="panel">
      <header className="panel-head">
        <h2>数据统计</h2>
        <p className="panel-desc">核心业务指标与近七日趋势（示意）。</p>
      </header>

      <div className="stat-grid">
        <article className="stat-card">
          <div className="stat-label">会员总数</div>
          <div className="stat-value">{s.memberCount}</div>
          <div className="stat-hint">含全部等级</div>
        </article>
        <article className="stat-card stat-card--accent">
          <div className="stat-label">今日预约</div>
          <div className="stat-value">{s.appointmentToday}</div>
          <div className="stat-hint">按演示日 2026-04-10</div>
        </article>
        <article className="stat-card">
          <div className="stat-label">待支付订单</div>
          <div className="stat-value">{s.orderPending}</div>
          <div className="stat-hint">需跟进催付</div>
        </article>
        <article className="stat-card">
          <div className="stat-label">演示营收合计</div>
          <div className="stat-value stat-value--money">
            ¥{s.revenueMonth.toLocaleString()}
          </div>
          <div className="stat-hint">已支付订单累加</div>
        </article>
      </div>

      <div className="chart-block">
        <h3 className="chart-title">近七日业务量</h3>
        <div className="bar-chart" role="img" aria-label="近七日业务量柱状图">
          {s.trend.map((t) => (
            <div key={t.label} className="bar-col">
              <div
                className="bar-fill"
                style={{ height: `${(t.value / maxBar) * 100}%` }}
                title={`${t.label}: ${t.value}`}
              />
              <span className="bar-label">{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
