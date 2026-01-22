type Props = {
  title: string;
  value: number;
};

export default function StatsCard({ title, value }: Props) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl shadow">
      <p className="text-sm text-gray-400">
        {title}
      </p>
      <p className="text-2xl font-bold text-white">
        {value}
      </p>
    </div>
  );
}
