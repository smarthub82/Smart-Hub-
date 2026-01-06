const marqueeItems = [
  "Shopify Expert",
  "Conversion Optimization",
  "Speed Performance",
  "Growth Marketing",
  "Ecommerce Strategy",
  "Mobile-First Design",
];
const icons = ["🚀", "🎯", "⚡", "📈", "💫", "📱"];

const Marquee = () => {
  const items = [...marqueeItems, ...marqueeItems]; // Duplicate for seamless loop

  return (
    <div className="relative flex overflow-x-hidden border-y border-border bg-primary/5 py-6">
      <div className="whitespace-nowrap animate-marquee flex">
        {items.map((item, index) => (
          <span key={index} className="mx-4 text-xl font-semibold flex items-center gap-2">
            <span className="text-2xl">{icons[index % icons.length]}</span>
            {item}
            <span className="text-primary mx-4">•</span>
          </span>
        ))}
      </div>
      <div className="whitespace-nowrap animate-marquee flex absolute top-6 left-0">
         {items.map((item, index) => (
          <span key={index} className="mx-4 text-xl font-semibold flex items-center gap-2">
            <span className="text-2xl">{icons[index % icons.length]}</span>
            {item}
            <span className="text-primary mx-4">•</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
