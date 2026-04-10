import { orders } from '../data/mock'

function statusClass(s: string) {
  const map: Record<string, string> = {
    待支付: 'tag--pending',
    已支付: 'tag--ok',
    退款中: 'tag--warn',
    已关闭: 'tag--off',
  }
  return map[s] ?? 'tag--muted'
}

export function OrdersPage() {
  return (
    <section className="panel">
      <header className="panel-head">
        <h2>订单管理</h2>
        <p className="panel-desc">订单金额、渠道与支付状态。</p>
      </header>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>订单号</th>
              <th>会员</th>
              <th>金额</th>
              <th>渠道</th>
              <th>下单时间</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.memberName}</td>
                <td className="num">¥{o.amount.toLocaleString()}</td>
                <td>{o.channel}</td>
                <td>{o.createdAt}</td>
                <td>
                  <span className={'tag ' + statusClass(o.status)}>{o.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
