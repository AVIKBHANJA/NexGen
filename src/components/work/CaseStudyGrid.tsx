interface CaseStudy {
  id: number;
  title: string;
  problem: string;
  solution: string;
  result: string;
  tags: string[];
}

interface CaseStudyGridProps {
  caseStudies: CaseStudy[];
}

export default function CaseStudyGrid({ caseStudies }: CaseStudyGridProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="group bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-soft border border-gray-200 overflow-hidden hover:shadow-soft-lg transition-smooth"
            >
              <div className="p-8">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-smooth">
                  {study.title}
                </h3>

                {/* Problem */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-700 mb-2 text-sm uppercase tracking-wide">
                    Problem
                  </h4>
                  <p className="text-gray-600">{study.problem}</p>
                </div>

                {/* Solution */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-700 mb-2 text-sm uppercase tracking-wide">
                    Solution
                  </h4>
                  <p className="text-gray-600">{study.solution}</p>
                </div>

                {/* Result */}
                <div className="pt-6 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-700 mb-2 text-sm uppercase tracking-wide">
                    Result
                  </h4>
                  <p className="text-lg font-semibold text-blue-600">
                    {study.result}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
