type Props = { chain: string[] };

export default function ReceivingChain({ chain }: Props) {
  return (
    <div className="flex flex-col gap-2 mt-3">
      {chain.map((server, i) => (
        <div key={i} className="flex items-center">
          <span className="w-6 h-6 flex items-center justify-center rounded-full bg-blue-500 text-white text-xs">
            {i + 1}
          </span>
          <span className="ml-2">{server}</span>
        </div>
      ))}
    </div>
  );
}
