import React, { useMemo, useState } from "react";
import "../assets/styles/GreekKeyboard.css";

const LETTER_ROWS = {
  lower: [
    ["α", "β", "γ", "δ", "ε", "ζ", "η", "θ", "ι", "κ"],
    ["λ", "μ", "ν", "ξ", "ο", "π", "ρ", "σ"],
    ["ς", "τ", "υ", "φ", "χ", "ψ", "ω"],
  ],
  upper: [
    ["Α", "Β", "Γ", "Δ", "Ε", "Ζ", "Η", "Θ", "Ι", "Κ"],
    ["Λ", "Μ", "Ν", "Ξ", "Ο", "Π", "Ρ", "Σ"],
    ["Σ", "Τ", "Υ", "Φ", "Χ", "Ψ", "Ω"],
  ],
};

const ACCENT_ROWS = {
  lower: [
    ["ά", "έ", "ή", "ί", "ό", "ύ", "ώ"],
    ["ὰ", "ὲ", "ὴ", "ὶ", "ὸ", "ὺ", "ὼ"],
    ["ᾶ", "ῆ", "ῖ", "ῦ", "ῶ"],
  ],
  upper: [
    ["Ά", "Έ", "Ή", "Ί", "Ό", "Ύ", "Ώ"],
    ["Ὰ", "Ὲ", "Ὴ", "Ὶ", "Ὸ", "Ὺ", "Ὼ"],
    [],
  ],
};

const BREATHING_ROWS = {
  lower: [
    ["ἀ", "ἐ", "ἠ", "ἰ", "ὀ", "ὐ", "ὠ"],
    ["ἁ", "ἑ", "ἡ", "ἱ", "ὁ", "ὑ", "ὡ"],
  ],
  upper: [
    ["Ἀ", "Ἐ", "Ἠ", "Ἰ", "Ὀ", "Ὠ"],
    ["Ἁ", "Ἑ", "Ἡ", "Ἱ", "Ὁ", "Ὑ", "Ὡ"],
  ],
};

function KeyRow({ keys, onInsert, counter }) {
  return (
    <div className={`greek-keyboard__row greek-keyboard__row-${counter}`}>
      {keys.map((key, index) => (
        <button
          key={`${key}-${index}`}
          type="button"
          className="greek-keyboard__key"
          onClick={() => onInsert(key)}
        >
          {key}
        </button>
      ))}
    </div>
  );
}

export default function GreekKeyboard({
  onInsert,
  onBackspace,
  onSpace,
  onClear,
}) {
  const [isShiftOn, setIsShiftOn] = useState(false);

  const letterRows = useMemo(
    () => (isShiftOn ? LETTER_ROWS.upper : LETTER_ROWS.lower),
    [isShiftOn],
  );

  const handleInsert = (key) => {
    onInsert(key);

    if (isShiftOn) {
      setIsShiftOn(false);
    }
  };
  return (
    <div className="greek-keyboard">
      <div className="greek-keyboard__section">
        {letterRows.map((row, index) => (
          <KeyRow
            key={`letters-${index}`}
            keys={row}
            onInsert={handleInsert}
            count={index}
          />
        ))}
      </div>

      <div className="greek-keyboard__actions">
        <button
          type="button"
          className={`greek-keyboard__action ${isShiftOn ? "active" : ""}  shift greek-keyboard__action--wide`}
          onClick={() => setIsShiftOn((prev) => !prev)}
        >
          Shift
        </button>

        <button
          type="button"
          className="greek-keyboard__action space greek-keyboard__action--wide"
          onClick={onSpace}
        >
          Space
        </button>

        <button
          type="button"
          className="greek-keyboard__action backspace greek-keyboard__action--wide"
          onClick={onBackspace}
        >
          ⌫ Backspace
        </button>

        <button
          type="button"
          onClick={onClear}
          className="greek-keyboard__action clear danger greek-keyboard__action--wide"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
