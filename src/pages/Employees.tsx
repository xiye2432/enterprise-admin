import { employees } from '../data/mock'

function statusClass(s: string) {
  const map: Record<string, string> = {
    在职: 'tag--ok',
    休假: 'tag--warn',
    离职: 'tag--off',
  }
  return map[s] ?? 'tag--muted'
}

export function EmployeesPage() {
  return (
    <section className="panel">
      <header className="panel-head">
        <h2>员工管理</h2>
        <p className="panel-desc">组织架构、岗位与在岗状态。</p>
      </header>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>工号</th>
              <th>姓名</th>
              <th>岗位</th>
              <th>部门</th>
              <th>联系方式</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((e) => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.role}</td>
                <td>{e.department}</td>
                <td>{e.phone}</td>
                <td>
                  <span className={'tag ' + statusClass(e.status)}>{e.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
