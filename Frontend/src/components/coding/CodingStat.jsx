export default function CodingStat({ stat }) {
  return (
    <div className="flex min-h-[90px] flex-col justify-center rounded-xl bg-foreground/[0.04] px-3.5 py-3">
      <dt className="order-2 mt-1 text-sm text-muted-foreground">{stat.label}</dt>
      <dd className="order-1 text-2xl font-medium text-foreground">
        {stat.value ?? <><span aria-hidden="true">—</span><span className="sr-only">Not available</span></>}
      </dd>
    </div>
  );
}
