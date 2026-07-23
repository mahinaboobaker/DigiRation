function StatCard({
  title,
  value,
  subtitle,
  icon,
  color,
}) {
  return (
    <div
      className={`${color} rounded-3xl text-white p-6 shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer`}
    >
      <div className="flex justify-between items-center">

        <div>

          <p className="text-sm opacity-90">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {value}
          </h2>

          <p className="text-sm mt-3 opacity-90">
            {subtitle}
          </p>

        </div>

        <div className="text-5xl bg-white/20 w-20 h-20 rounded-2xl flex items-center justify-center">

          {icon}

        </div>

      </div>

      <div className="mt-6 flex justify-between items-center">

        <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
          Updated Today
        </span>

        <span className="font-bold text-lg">
          ↗
        </span>

      </div>

    </div>
  );
}

export default StatCard;