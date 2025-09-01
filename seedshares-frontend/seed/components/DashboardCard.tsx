interface DashboardCardProps {
  data: {
    id: number;
    title: string;
    value: string;
  }
}

const DashboardCard: React.FC<DashboardCardProps> = ({ data }) => {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold text-lg">{data.title}</h2>
      <p className="mt-2 text-gray-600">{data.value}</p>
    </div>
  )
}

export default DashboardCard
