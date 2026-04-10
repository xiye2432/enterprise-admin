import { members } from '../data/mock'

export function MembersPage() {
  return (
    <section className="panel">
      <header className="panel-head">
        <h2>会员管理</h2>
        <p className="panel-desc">会员档案、等级与积分一览（演示数据）。</p>
      </header>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>会员编号</th>
              <th>姓名</th>
              <th>手机</th>
              <th>等级</th>
              <th>积分</th>
              <th>入会日期</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.id}>
                <td>{m.id}</td>
                <td>{m.name}</td>
                <td>{m.phone}</td>
                <td>
                  <span className={'tag tag--' + m.level}>{m.level}</span>
                </td>
                <td>{m.points.toLocaleString()}</td>
                <td>{m.joinedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
