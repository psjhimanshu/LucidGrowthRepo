type Props = {
  subject: string;
  espType: string;
  receivingChain: string[];
};

function simplifyChain(chain: string[]) {
  return chain.map((line) => {
    let label = "Mail Server";
    let ip = "";

    // Find server
    const serverMatch =
      line.match(/from\s+([^\s]+)/i) || line.match(/by\s+([^\s]+)/i);
    const server = serverMatch ? serverMatch[1] : "";

    // Find IP (IPv4 or IPv6)
    const ipv4Match = line.match(/\[([0-9.]+)\]/);
    const ipv6Match = line.match(/([0-9a-f:]{15,})/i); // 15+ chars with :

    if (ipv4Match) {
      ip = ipv4Match[1];
    } else if (ipv6Match) {
      ip = ipv6Match[1];
    }

    // Friendly provider detection
    if (server.includes("google") || server.includes("gmail")) {
      label = "Google Mail Server";
    } else if (server.includes("yahoo")) {
      label = "Yahoo Mail Server";
    } else if (
      server.includes("outlook") ||
      server.includes("hotmail") ||
      server.includes("live")
    ) {
      label = "Microsoft Outlook Server";
    } else if (server.includes("zoho")) {
      label = "Zoho Mail Server";
    } else if (server.includes("mailgun")) {
      label = "Mailgun Server";
    } else if (ipv6Match) {
      label = "IPv6 Mail Server";
    } else {
      label = server || "Unknown Server";
    }

    return { label, ip };
  });
}

export default function EmailCard({ subject, espType, receivingChain }: Props) {
  const simplified = simplifyChain(receivingChain);

  // ESP badge colors
  const espColors: Record<string, string> = {
    Gmail: "bg-red-100 text-red-600",
    Outlook: "bg-blue-100 text-blue-600",
    Zoho: "bg-orange-100 text-orange-600",
    "Amazon SES": "bg-green-100 text-green-600",
    Unknown: "bg-gray-100 text-gray-600",
  };

  return (
    <div className="p-5 rounded-2xl bg-white shadow-md hover:shadow-lg transition">
      {/* Subject */}
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        {subject || "No Subject"}
      </h2>

      {/* ESP Badge */}
      <span
        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
          espColors[espType] || "bg-gray-200 text-gray-700"
        }`}
      >
        {espType}
      </span>

      {/* Receiving Chain */}
      <h3 className="mt-4 mb-2 text-sm font-semibold text-gray-700">
        Delivery Path:
      </h3>
      {simplified.length === 0 ? (
        <p className="text-gray-500 text-sm">No delivery info available</p>
      ) : (
        <div className="flex flex-col gap-2">
          {simplified.map((hop, i) => (
  <div
    key={i}
    className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 border"
  >
    <span className="w-6 h-6 flex items-center justify-center rounded-full bg-blue-500 text-white text-xs">
      {i + 1}
    </span>
    <div>
      <p className="text-sm font-medium">{hop.label}</p>
      {hop.ip && (
        <p className="text-xs text-gray-500">
          {hop.ip.includes(":") ? "IPv6: " : "IP: "}
          {hop.ip}
        </p>
      )}
    </div>
  </div>
))}
        </div>
      )}
    </div>
  );
}
