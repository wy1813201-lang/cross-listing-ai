"use client";

interface ListingData {
  title: string;
  bulletPoints: string[];
  description: string;
  keywords: string[];
}

function CopyBtn({ text }: { text: string }) {
  const copy = () => navigator.clipboard.writeText(text);
  return (
    <button onClick={copy} className="text-xs text-blue-500 hover:text-blue-700 ml-2">
      复制
    </button>
  );
}

export default function ListingResult({ data }: { data: ListingData }) {
  const allText = `Title:\n${data.title}\n\nBullet Points:\n${data.bulletPoints.map((b, i) => `${i + 1}. ${b}`).join("\n")}\n\nDescription:\n${data.description}\n\nKeywords:\n${data.keywords.join(", ")}`;

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-800">生成结果</h2>
        <CopyBtn text={allText} />
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-1">商品标题</h3>
        <p className="bg-white p-3 rounded-lg border text-gray-800">{data.title}</p>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-1">五点描述 (Bullet Points)</h3>
        <ul className="bg-white p-3 rounded-lg border space-y-2">
          {data.bulletPoints.map((bp, i) => (
            <li key={i} className="text-gray-800">
              <span className="font-medium text-blue-600 mr-2">●</span>
              {bp}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-1">商品描述</h3>
        <p className="bg-white p-3 rounded-lg border text-gray-800 whitespace-pre-line">{data.description}</p>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-1">搜索关键词</h3>
        <div className="flex flex-wrap gap-2">
          {data.keywords.map((kw, i) => (
            <span key={i} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
