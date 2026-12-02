"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type DragEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";

type ActiveDrag = {
  pointerId: number;
  startX: number;
  startY: number;
  startScrollLeft: number;
  lastX: number;
  lastMoveAt: number;
  velocity: number;
  isDragging: boolean;
};

export function useHorizontalDragScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeDragRef = useRef<ActiveDrag | null>(null);
  const suppressClickRef = useRef(false);
  const animationFrameRef = useRef<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isMomentumScrolling, setIsMomentumScrolling] = useState(false);

  const stopMomentum = useCallback(() => {
    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, []);

  const startMomentum = useCallback((initialVelocity: number) => {
    const container = containerRef.current;
    if (!container || Math.abs(initialVelocity) < 0.025) {
      setIsMomentumScrolling(false);
      return;
    }

    setIsMomentumScrolling(true);
    let velocity = initialVelocity;
    let previousFrameTime = performance.now();

    const animate = (now: number) => {
      const elapsed = Math.min(now - previousFrameTime, 32);
      previousFrameTime = now;

      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      const nextScrollLeft = container.scrollLeft + velocity * elapsed;
      const boundedScrollLeft = Math.min(
        maxScrollLeft,
        Math.max(0, nextScrollLeft),
      );

      container.scrollLeft = boundedScrollLeft;
      velocity *= Math.pow(0.92, elapsed / 16.67);

      const hitEdge = boundedScrollLeft !== nextScrollLeft;
      if (hitEdge || Math.abs(velocity) < 0.025) {
        animationFrameRef.current = null;
        setIsMomentumScrolling(false);
        return;
      }

      animationFrameRef.current = window.requestAnimationFrame(animate);
    };

    animationFrameRef.current = window.requestAnimationFrame(animate);
  }, []);

  useEffect(() => stopMomentum, [stopMomentum]);

  const onPointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      const container = containerRef.current;
      if (!container) return;

      stopMomentum();
      setIsMomentumScrolling(false);
      activeDragRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startScrollLeft: container.scrollLeft,
        lastX: event.clientX,
        lastMoveAt: performance.now(),
        velocity: 0,
        isDragging: false,
      };
    },
    [stopMomentum],
  );

  const onPointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const activeDrag = activeDragRef.current;
    const container = containerRef.current;

    if (
      !activeDrag ||
      !container ||
      activeDrag.pointerId !== event.pointerId
    ) {
      return;
    }

    const deltaX = event.clientX - activeDrag.startX;
    const deltaY = event.clientY - activeDrag.startY;

    if (!activeDrag.isDragging) {
      if (Math.abs(deltaX) < 6 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

      activeDrag.isDragging = true;
      setIsDragging(true);
      try {
        container.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture can fail if the pointer was already released.
      }
    }

    event.preventDefault();
    container.scrollLeft = activeDrag.startScrollLeft - deltaX;

    const now = performance.now();
    const elapsed = Math.max(1, now - activeDrag.lastMoveAt);
    const instantVelocity = -(event.clientX - activeDrag.lastX) / elapsed;
    activeDrag.velocity = activeDrag.velocity * 0.65 + instantVelocity * 0.35;
    activeDrag.lastX = event.clientX;
    activeDrag.lastMoveAt = now;
  }, []);

  const finishPointer = useCallback(
    (event: PointerEvent<HTMLDivElement>, shouldContinueMotion: boolean) => {
      const activeDrag = activeDragRef.current;
      if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;

      activeDragRef.current = null;
      setIsDragging(false);

      if (activeDrag.isDragging) {
        suppressClickRef.current = true;
        window.requestAnimationFrame(() => {
          suppressClickRef.current = false;
        });

        if (shouldContinueMotion) {
          startMomentum(activeDrag.velocity);
        }
      }
    },
    [startMomentum],
  );

  const onPointerUp = useCallback(
    (event: PointerEvent<HTMLDivElement>) => finishPointer(event, true),
    [finishPointer],
  );

  const onPointerCancel = useCallback(
    (event: PointerEvent<HTMLDivElement>) => finishPointer(event, false),
    [finishPointer],
  );

  const onClickCapture = useCallback((event: MouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;

    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  }, []);

  const onDragStart = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  }, []);

  return {
    ref: containerRef,
    isDragging,
    isMomentumScrolling,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onClickCapture,
    onDragStart,
  };
}
