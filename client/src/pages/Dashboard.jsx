import StatCard from "../components/StatCard";

export default function Dashboard() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-5">
        <StatCard title="Videos" value="0" />
        <StatCard title="Queue" value="0" />
        <StatCard title="Uploaded" value="0" />
        <StatCard title="Failed" value="0" />
      </div>
    </>
  );
}