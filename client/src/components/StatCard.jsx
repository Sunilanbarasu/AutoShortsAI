export default function StatCard({ title, value }) {
  return (
    <div className="bg-slate-800 rounded-xl p-6">
      <p>{title}</p>

      <h2 className="text-4xl mt-3 font-bold">
        {value}
      </h2>
    </div>
  );
}