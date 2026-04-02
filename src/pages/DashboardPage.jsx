import SummaryCards from '../components/SummaryCards';
import BalanceChart from '../components/BalanceChart';
import SpendingPieChart from '../components/SpendingPieChart';
import RecentTransactions from '../components/RecentTransactions';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <BalanceChart />
        </div>
        <div>
          <SpendingPieChart />
        </div>
      </div>
      <RecentTransactions />
    </div>
  );
}
