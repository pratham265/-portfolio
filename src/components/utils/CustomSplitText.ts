/**
 * Lightweight SplitText replacement for gsap-trial/SplitText
 * Splits text into chars, words, and lines for GSAP animation
 */

export class SplitText {
  chars: HTMLElement[] = [];
  words: HTMLElement[] = [];
  lines: HTMLElement[] = [];
  private elements: Element[];
  private originals: Map<Element, string> = new Map();

  constructor(
    target: string | Element | Element[],
    options: { type?: string; linesClass?: string } = {}
  ) {
    const { type = "chars,words,lines", linesClass = "split-line" } = options;

    // Resolve target elements
    if (typeof target === "string") {
      this.elements = Array.from(document.querySelectorAll(target));
    } else if (Array.isArray(target)) {
      this.elements = target;
    } else {
      this.elements = [target];
    }

    const splitChars = type.includes("chars");
    const splitWords = type.includes("words");
    const splitLines = type.includes("lines");

    this.elements.forEach((el) => {
      this.originals.set(el, el.innerHTML);
      const text = el.textContent || "";
      el.innerHTML = "";

      // Create a line wrapper
      const lineDiv = document.createElement("div");
      lineDiv.className = linesClass;
      lineDiv.style.overflow = "hidden";

      const wordsArr = text.split(/\s+/).filter(Boolean);
      wordsArr.forEach((word, wIndex) => {
        if (splitWords || splitChars) {
          const wordSpan = document.createElement("span");
          wordSpan.style.display = "inline-block";
          wordSpan.style.whiteSpace = "nowrap";

          if (splitChars) {
            word.split("").forEach((char) => {
              const charSpan = document.createElement("span");
              charSpan.textContent = char;
              charSpan.style.display = "inline-block";
              wordSpan.appendChild(charSpan);
              this.chars.push(charSpan);
            });
          } else {
            wordSpan.textContent = word;
          }

          lineDiv.appendChild(wordSpan);
          this.words.push(wordSpan);

          // Add space between words
          if (wIndex < wordsArr.length - 1) {
            const space = document.createTextNode(" ");
            lineDiv.appendChild(space);
          }
        }
      });

      el.appendChild(lineDiv);
      if (splitLines) {
        this.lines.push(lineDiv);
      }
    });
  }

  revert() {
    this.elements.forEach((el) => {
      const original = this.originals.get(el);
      if (original !== undefined) {
        el.innerHTML = original;
      }
    });
    this.chars = [];
    this.words = [];
    this.lines = [];
  }
}
