import React, {
  useRef,
  useEffect,
  useCallback,
  useState,
  type CSSProperties,
} from "react";
import { useNavigate } from "@remix-run/react";
import {
  motion,
  useMotionValue,
  useTransform,
  useAnimationFrame,
} from "framer-motion";
import { colors, fonts, radii } from "~/packages/shared/theme";

export interface CardItem {
  image: string;
  link: string;
  label?: string;
}

interface Props {
  cards?: CardItem[];
  cardWidth?: number;
  cardHeight?: number;
  faceOffset?: number;
  tiltX?: number;
  tiltZ?: number;
  initialRotateY?: number;
  perspective?: number;
  originX?: string;
  originY?: string;
  dragSensitivityX?: number;
  dragSensitivityY?: number;
  rightDragSensitivity?: number;
  autoRotateSpeed?: number;
  clickThreshold?: number;
  openInNewTab?: boolean;
}

const defaultCards: CardItem[] = [
  {
    image: "/images/cover-silverlynx.jpg",
    link: "/projects/silverlynx-technologies",
    label: "Pottery portfolio",
  },
  {
    image: "/images/cover-echostream.jpg",
    link: "/projects/echostream-entertainment",
    label: "EchoStream app",
  },
  {
    image: "/images/cover-pulsetech.jpg",
    link: "/projects/pulsetech-innovations",
    label: "PulseTech shop",
  },
  {
    image: "/images/cover-evergreen.jpg",
    link: "/projects/evergreen-solutions",
    label: "Evergreen art",
  },
  {
    image: "/images/project-1.jpg",
    link: "/projects/silverlynx-technologies",
    label: "SilverLynx",
  },
  {
    image: "/images/project-3.jpg",
    link: "/projects/echostream-entertainment",
    label: "Mobile app",
  },
  {
    image: "/images/project-4.jpg",
    link: "/projects/pulsetech-innovations",
    label: "E-commerce",
  },
  {
    image: "/images/project-2.jpg",
    link: "/projects/evergreen-solutions",
    label: "Artist portfolio",
  },
];

export function CardRing({
  cards = defaultCards,
  cardWidth = 200,
  cardHeight = 300,
  faceOffset = 25,
  tiltX = 22.5,
  tiltZ = -12,
  initialRotateY = 30,
  perspective = 2000,
  originX = "0%",
  originY = "50%",
  dragSensitivityX = 0.5,
  dragSensitivityY = 0.2,
  rightDragSensitivity = 0.3,
  autoRotateSpeed = 0.15,
  clickThreshold = 5,
  openInNewTab = false,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const rotateY = useMotionValue(initialRotateY);
  const userRotateX = useMotionValue(0);
  const userTiltZ = useMotionValue(tiltZ);
  const rightDragging = useRef(false);
  const rightLastPos = useRef({ x: 0, y: 0 });
  const pointerDownPos = useRef({ x: 0, y: 0 });
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  const combinedTiltX = useTransform(userRotateX, (v) => v + tiltX);

  useEffect(() => setMounted(true), []);

  useAnimationFrame(() => {
    rotateY.set(rotateY.get() + autoRotateSpeed);
  });

  useEffect(() => {
    rotateY.set(initialRotateY);
  }, [initialRotateY, rotateY]);

  useEffect(() => {
    userTiltZ.set(tiltZ);
  }, [tiltZ, userTiltZ]);

  const goto = useCallback(
    (link: string) => {
      if (!link) return;
      const isInternal = link.startsWith("/") && !link.startsWith("//");
      if (isInternal && !openInNewTab) {
        navigate(link);
      } else if (openInNewTab) {
        window.open(link, "_blank", "noopener");
      } else {
        window.location.href = link;
      }
    },
    [navigate, openInNewTab]
  );

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    pointerDownPos.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (e.button !== 0) return;
      const dx = e.clientX - pointerDownPos.current.x;
      const dy = e.clientY - pointerDownPos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist >= clickThreshold) return;

      const overlay = overlayRef.current;
      if (!overlay) return;
      overlay.style.pointerEvents = "none";
      const el = document.elementFromPoint(e.clientX, e.clientY);
      overlay.style.pointerEvents = "auto";

      const cardEl = el?.closest("[data-link]") as HTMLElement | null;
      if (cardEl?.dataset.link) goto(cardEl.dataset.link);
    },
    [clickThreshold, goto]
  );

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: { delta: { x: number; y: number } }
  ) => {
    rotateY.set(rotateY.get() + info.delta.x * dragSensitivityX);
    const newX = userRotateX.get() - info.delta.y * dragSensitivityY;
    userRotateX.set(Math.max(-60, Math.min(60, newX)));
  };

  const handleContextMenu = useCallback((e: MouseEvent) => {
    e.preventDefault();
  }, []);

  const handleRightDown = useCallback((e: MouseEvent) => {
    if (e.button !== 2) return;
    e.preventDefault();
    rightDragging.current = true;
    rightLastPos.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleRightMove = useCallback(
    (e: MouseEvent) => {
      if (!rightDragging.current) return;
      const dx = e.clientX - rightLastPos.current.x;
      const newZ = userTiltZ.get() + dx * rightDragSensitivity;
      userTiltZ.set(Math.max(-45, Math.min(45, newZ)));
      rightLastPos.current = { x: e.clientX, y: e.clientY };
    },
    [rightDragSensitivity, userTiltZ]
  );

  const handleRightUp = useCallback((e: MouseEvent) => {
    if (e.button === 2) rightDragging.current = false;
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("contextmenu", handleContextMenu);
    el.addEventListener("mousedown", handleRightDown);
    window.addEventListener("mousemove", handleRightMove);
    window.addEventListener("mouseup", handleRightUp);
    return () => {
      el.removeEventListener("contextmenu", handleContextMenu);
      el.removeEventListener("mousedown", handleRightDown);
      window.removeEventListener("mousemove", handleRightMove);
      window.removeEventListener("mouseup", handleRightUp);
    };
  }, [handleContextMenu, handleRightDown, handleRightMove, handleRightUp]);

  const anglePer = 360 / cards.length;

  return (
    <div
      ref={containerRef}
      style={{
        ...containerStyle,
        perspective: `${perspective}px`,
        opacity: mounted ? 1 : 0,
        transition: "opacity .6s ease",
      }}
    >
      <div aria-hidden style={haloStyle} />

      <motion.div
        ref={overlayRef}
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0}
        dragMomentum={false}
        onDrag={handleDrag}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={dragOverlayStyle}
      />

      <motion.div
        style={{
          ...sceneWrapper,
          rotateX: combinedTiltX,
          rotateZ: userTiltZ,
        }}
      >
        <motion.div style={{ ...sceneWrapper, rotateY }}>
          {cards.map((card, index) => (
            <div
              key={`${card.link}-${index}`}
              style={{
                ...cardBaseStyle,
                width: cardWidth,
                height: cardHeight,
                top: -(cardHeight / 2),
                transformOrigin: `${originX} ${originY}`,
                transform: `rotateY(${index * anglePer}deg)`,
              }}
            >
              <div
                data-link={card.link}
                style={{
                  ...cardFaceStyle,
                  width: cardWidth,
                  height: cardHeight,
                  left: faceOffset,
                  backgroundImage: `url(${card.image})`,
                }}
              >
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 120,
                    background:
                      "linear-gradient(180deg, rgba(17,17,17,0) 0%, rgba(17,17,17,0.65) 100%)",
                    pointerEvents: "none",
                  }}
                />
                <div style={cornerDotStyle} />
                <div style={labelStyle}>
                  <span style={labelDotStyle} />
                  {card.label || `0${index + 1}`}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

const containerStyle: CSSProperties = {
  width: "100%",
  height: "100%",
  minHeight: 440,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "transparent",
  overflow: "visible",
  position: "relative",
  userSelect: "none",
  WebkitUserSelect: "none",
  touchAction: "none",
};

const dragOverlayStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  zIndex: 100,
  cursor: "grab",
};

const sceneWrapper: CSSProperties = {
  position: "relative",
  width: 0,
  height: 0,
  transformStyle: "preserve-3d",
};

const cardBaseStyle: CSSProperties = {
  position: "absolute",
  left: 0,
  transformStyle: "preserve-3d",
};

const cardFaceStyle: CSSProperties = {
  position: "absolute",
  borderRadius: radii.lg,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundColor: colors.surface,
  backfaceVisibility: "visible",
  WebkitBackfaceVisibility: "visible",
  transformStyle: "preserve-3d",
  cursor: "pointer",
  overflow: "hidden",
  border: `1px solid ${colors.line}`,
  boxShadow:
    "0 24px 60px -24px rgba(17,17,17,0.45), inset 0 0 0 1px rgba(255,255,255,0.08)",
};

const haloStyle: CSSProperties = {
  position: "absolute",
  width: 420,
  height: 420,
  borderRadius: "50%",
  background: `radial-gradient(circle, ${colors.accent} 0%, rgba(140,255,46,0) 65%)`,
  opacity: 0.35,
  filter: "blur(6px)",
  zIndex: 0,
  pointerEvents: "none",
};

const labelStyle: CSSProperties = {
  position: "absolute",
  left: 12,
  bottom: 12,
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "8px 12px",
  borderRadius: 999,
  background: "rgba(255,255,255,0.92)",
  backdropFilter: "blur(6px)",
  color: colors.ink,
  fontFamily: fonts.display,
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "-0.01em",
  pointerEvents: "none",
  maxWidth: "fit-content",
};

const labelDotStyle: CSSProperties = {
  width: 6,
  height: 6,
  borderRadius: 999,
  background: colors.accent,
};

const cornerDotStyle: CSSProperties = {
  position: "absolute",
  top: 12,
  right: 12,
  width: 10,
  height: 10,
  borderRadius: 999,
  background: colors.accent,
  boxShadow: "0 0 0 4px rgba(140,255,46,0.25)",
  pointerEvents: "none",
};
