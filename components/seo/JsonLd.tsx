type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

function safeJsonLdString(block: Record<string, unknown>): string {
  try {
    const json = JSON.stringify(block, (_, value) => {
      if (typeof value === 'bigint') return value.toString();
      return value;
    });
    return json.replace(/</g, '\\u003c');
  } catch {
    return '{}';
  }
}

export default function JsonLd({ data }: JsonLdProps) {
  const blocks = Array.isArray(data) ? data : [data];
  return (
    <>
      {blocks.map((block, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLdString(block),
          }}
        />
      ))}
    </>
  );
}