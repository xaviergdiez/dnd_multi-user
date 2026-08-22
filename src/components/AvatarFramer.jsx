import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { framingStyle, panFraming } from "../utils/framing";
import Icon from "./ui/Icon";
import "./AvatarFramer.css";

// Preview aspect ratios mirror where each crop is actually shown: the header
// portrait is a ~200x160 landscape box, the background portrait is 3:4.
const VIEWS = [
  { key: "header", label: "Header", aspect: "5 / 4" },
  { key: "full", label: "Full portrait", aspect: "3 / 4" },
];

const AvatarFramer = forwardRef(function AvatarFramer({ src, framing, setFraming }, ref) {
  const dialogRef = useRef(null);
  const dragRef = useRef(null);
  const [view, setView] = useState("header");

  useImperativeHandle(ref, () => ({
    open() {
      setView("header");
      dialogRef.current?.showModal();
    },
  }));

  const current = framing?.[view] ?? { zoom: 1, x: 50, y: 50 };

  const update = (patch) =>
    setFraming((prev) => ({ ...prev, [view]: { ...prev[view], ...patch } }));

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      start: current,
      box: e.currentTarget.getBoundingClientRect(),
    };
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d) return;
    update(panFraming(d.start, e.clientX - d.startX, e.clientY - d.startY, d.box));
  };

  const onPointerUp = () => { dragRef.current = null; };

  return (
    <dialog ref={dialogRef} className="framer">
      <div className="framer__head">
        <div className="framer__tabs" role="tablist">
          {VIEWS.map((v) => (
            <button
              key={v.key}
              type="button"
              role="tab"
              aria-selected={view === v.key}
              className={`framer__tab ${view === v.key ? "framer__tab--active" : ""}`}
              onClick={() => setView(v.key)}
            >
              {v.label}
            </button>
          ))}
        </div>
        <button type="button" className="icon-button" onClick={() => dialogRef.current?.close()} aria-label="Close">
          <Icon name="close" />
        </button>
      </div>

      <p className="framer__hint">Drag the image to reposition it, then set the zoom.</p>

      <div
        className="framer__stage"
        style={{ aspectRatio: VIEWS.find((v) => v.key === view).aspect }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <img src={src} alt="" draggable="false" style={framingStyle(current)} />
      </div>

      <label className="framer__zoom">
        Zoom
        <input
          type="range"
          min="1"
          max="3"
          step="0.05"
          value={current.zoom}
          onChange={(e) => update({ zoom: Number(e.target.value) })}
        />
        <span className="framer__zoom-value">{current.zoom.toFixed(2)}×</span>
      </label>

      <div className="framer__actions">
        <button
          type="button"
          className="framer__reset"
          onClick={() => update({ zoom: view === "header" ? 1.4 : 1, x: 50, y: view === "header" ? 12 : 50 })}
        >
          Reset
        </button>
        <button type="button" className="framer__done" onClick={() => dialogRef.current?.close()}>
          Done
        </button>
      </div>
    </dialog>
  );
});

export default AvatarFramer;
