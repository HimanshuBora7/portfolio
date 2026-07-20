"use client";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";

const codeLines = [
  { text: "const ", color: "text-purple-400" },
  { text: "himanshu", color: "text-blue-300" },
  { text: " = {", color: "text-gray-300" },
  { text: "", color: "" }, // newline
  {
    text: "  role: ",
    color: "text-gray-300",
    value: '"Full Stack Developer"',
    valueColor: "text-green-400",
  },
  {
    text: "  coreLanguages: ",
    color: "text-gray-300",
    value: '["Java", "C", "JavaScript"]',
    valueColor: "text-amber-300",
  },
  {
    text: "  webEcosystem: ",
    color: "text-gray-300",
    value: '["React", "Node.js"]',
    valueColor: "text-amber-300",
  },
  {
    text: "  focus: ",
    color: "text-gray-300",
    value: '["Data Structures", "Scalable Web Applications"]',
    valueColor: "text-amber-300",
  },
  {
    text: "  fuel: ",
    color: "text-gray-300",
    value: '"Coffee & Code"',
    valueColor: "text-green-400",
  },
  { text: "", color: "" }, // newline
  { text: "};", color: "text-gray-300" },
];

function Cursor() {
  return (
    <motion.span
      className="inline-block w-[2px] h-[1.1em] bg-blue-400 ml-[1px] align-middle"
      animate={{ opacity: [1, 1, 0, 0] }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: "linear",
        times: [0, 0.49, 0.5, 1],
      }}
    />
  );
}

export default function CodeEditor() {
  const [displayedLines, setDisplayedLines] = useState<number>(0);
  const [currentCharIndex, setCurrentCharIndex] = useState<number>(0);
  const [isTypingDone, setIsTypingDone] = useState(false);

  useEffect(() => {
    if (displayedLines >= codeLines.length) {
      setIsTypingDone(true);
      return;
    }

    const currentLine = codeLines[displayedLines];
    const fullText = getFullLineText(currentLine);

    if (fullText.length === 0) {
      // Empty line — advance immediately
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => prev + 1);
        setCurrentCharIndex(0);
      }, 100);
      return () => clearTimeout(timeout);
    }

    if (currentCharIndex < fullText.length) {
      const timeout = setTimeout(
        () => {
          setCurrentCharIndex((prev) => prev + 1);
        },
        40 + Math.random() * 40,
      ); // Realistic typing speed variance
      return () => clearTimeout(timeout);
    } else {
      // Line complete, move to next
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => prev + 1);
        setCurrentCharIndex(0);
      }, 200);
      return () => clearTimeout(timeout);
    }
  }, [displayedLines, currentCharIndex]);

  function getFullLineText(line: (typeof codeLines)[number]): string {
    let full = line.text;
    if ("value" in line && line.value) {
      full += line.value;
    }
    return full;
  }

  function renderLine(
    line: (typeof codeLines)[number],
    lineIndex: number,
    charLimit?: number,
  ) {
    const fullText = getFullLineText(line);
    if (fullText.length === 0) return null;

    if (charLimit === undefined) charLimit = fullText.length;

    const visibleText = fullText.slice(0, charLimit);

    // Split visibleText back into key and value parts
    const keyPart = visibleText.slice(0, Math.min(charLimit, line.text.length));
    const valuePart =
      charLimit > line.text.length ? visibleText.slice(line.text.length) : "";

    return (
      <span>
        <span className={line.color}>{keyPart}</span>
        {valuePart && (
          <span className={line.valueColor || line.color}>{valuePart}</span>
        )}
      </span>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="hidden lg:block"
    >
      <div className="relative">
        {/* Glow behind editor */}
        <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 rounded-3xl blur-2xl" />

        {/* Editor window */}
        <div className="relative bg-[#1e1e2e] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#181825] border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-xs text-gray-500 ml-2 font-mono">
              about.ts
            </span>
          </div>

          {/* Code area */}
          <div className="p-5 font-mono text-sm leading-7 min-h-[280px]">
            {codeLines.map((line, lineIndex) => {
              if (lineIndex > displayedLines) return null;

              const fullText = getFullLineText(line);
              const isCurrentLine = lineIndex === displayedLines;
              const charLimit = isCurrentLine
                ? currentCharIndex
                : fullText.length;

              return (
                <div key={lineIndex} className="flex">
                  {/* Line number */}
                  <span className="text-gray-600 select-none w-8 text-right mr-4 text-xs leading-7">
                    {lineIndex + 1}
                  </span>

                  {/* Code content */}
                  <span>
                    {fullText.length === 0 ? (
                      <span>&nbsp;</span>
                    ) : (
                      <>
                        {renderLine(line, lineIndex, charLimit)}
                        {isCurrentLine && !isTypingDone && <Cursor />}
                      </>
                    )}
                  </span>
                </div>
              );
            })}

            {/* Cursor on empty last line after typing is done */}
            {isTypingDone && (
              <div className="flex">
                <span className="text-gray-600 select-none w-8 text-right mr-4 text-xs leading-7">
                  {codeLines.length + 1}
                </span>
                <Cursor />
              </div>
            )}
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between px-4 py-1.5 bg-[#181825] border-t border-white/5 text-[10px] text-gray-500">
            <span>TypeScript</span>
            <span>UTF-8</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
