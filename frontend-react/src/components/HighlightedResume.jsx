export default function HighlightedResume({ text, highlights }) {
  if (!text) return null;

  let htmlText = text;

  highlights.forEach((word) => {
    const regex = new RegExp(`(${word})`, "gi");
    htmlText = htmlText.replace(
      regex,
      `<span class="bg-yellow-300 px-1 rounded">${word}</span>`
    );
  });

  return (
    <div
      className="p-4 rounded-xl border bg-white leading-7"
      dangerouslySetInnerHTML={{ __html: htmlText }}
    ></div>
  );
}
