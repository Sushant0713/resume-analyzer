export const highlightText = (resumeText, highlights = []) => {
  if (!resumeText || highlights.length === 0) return resumeText;

  let highlighted = resumeText;

  highlights.forEach((item) => {
    const sentence = item.sentence.trim();

    if (!sentence) return;

    // Escape regex special characters
    const safeSentence = sentence.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const regex = new RegExp(safeSentence, "gi");

    highlighted = highlighted.replace(
      regex,
      `<mark class="bg-yellow-300 text-black px-1 rounded">${sentence}</mark>`
    );
  });

  return highlighted;
};
