import { appointments } from '../data/mock'

function statusClass(s: string) {
  const map: Record<string, string> = {
    待确认: 'tag--pending',
    已确认: 'tag--ok',
    已完成: 'tag--done',
    已取消: 'tag--off',
  }
  return map[s] ?? 'tag--muted'
}

export function AppointmentsPage() {
  return (
    <section className="panel">
      <header className="panel-head">
        <h2>预约管理</h2>
        <p className="panel-desc">服务预约、时段与接待人分配。</p>
      </header>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>预约单号</th>
              <th>会员</th>
              <th>服务项目</th>
              <th>接待员工</th>
              <th>时段</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.memberName}</td>
                <td>{a.service}</td>
                <td>{a.staff}</td>
                <td>{a.slot}</td>
                <td>
                  <span className={'tag ' + statusClass(a.status)}>{a.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
