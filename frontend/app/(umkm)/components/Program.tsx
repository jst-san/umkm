import { toRp } from "@/lib/formatter";

export default function Program({
  data,
  onClick,
}: {
  data: any;
  onClick: () => void;
}) {
  return (
    <div className="bg-white w-full border-b-2 border-emerald-500 rounded-xl shadow-xs">
      <div className="p-6">
        <h6 className="text-xl font-semibold">{data.name}</h6>
        <span className="">Hingga {toRp(data.max_amount)}</span>
        <div className="text-sm text-slate-600">
          Cicilan{" "}
          <span className="text-emerald-500">{data.interest_rate}%</span> hingga{" "}
          <span className="text-emerald-500">{data.max_tenor}</span> bulan
        </div>
        <button className="btn-primary mt-3 rounded" onClick={onClick}>
          Pinjam
        </button>
      </div>
    </div>
  );
}
