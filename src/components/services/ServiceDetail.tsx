interface ServiceDetailProps {
  service: {
    id: number;
    title: string;
    icon: string;
    description: string;
    for: string;
    includes: string[];
    benefits: string[];
  };
  index: number;
}

export default function ServiceDetail({ service, index }: ServiceDetailProps) {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
        isEven ? "" : "lg:grid-cols-2"
      }`}
    >
      {/* Content */}
      <div className={isEven ? "" : "lg:order-2"}>
        <div className="text-5xl mb-6">{service.icon}</div>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          {service.title}
        </h2>
        <p className="text-xl text-gray-600 mb-6">{service.description}</p>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">For:</h3>
          <p className="text-gray-700">{service.for}</p>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            What's Included:
          </h3>
          <ul className="space-y-3">
            {service.includes.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">✓</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Benefits */}
      <div className={isEven ? "lg:order-2" : ""}>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-10 rounded-2xl border border-blue-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">
            Key Benefits:
          </h3>
          <ul className="space-y-4">
            {service.benefits.map((benefit, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-blue-600 text-white font-bold">
                    {i + 1}
                  </div>
                </div>
                <span className="text-gray-700">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
