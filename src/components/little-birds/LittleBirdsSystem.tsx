import { useCallback, useEffect, useRef, useState } from 'react';
import { BirdCharacter } from './BirdCharacter';
import { FireworksCelebration } from './FireworksCelebration';
import { HELPER_CLUSTERS } from './HelperProps';
import { useLittleBirds } from './LittleBirdsContext';
import type { BirdId, BirdMotionPose, HelperClusterId } from './types';

function getViewportProfile() {
  const w = typeof window === 'undefined' ? 1280 : window.innerWidth;
  const h = typeof window === 'undefined' ? 800 : window.innerHeight;
  const isMobile = w < 640;
  const isTablet = w >= 640 && w < 1024;
  return {
    w,
    h,
    isMobile,
    isTablet,
    baseScale: isMobile ? 0.72 : isTablet ? 0.86 : 1,
    safeRightX: isMobile ? w - 34 : isTablet ? w - 58 : w - 84,
    safeLeftX: isMobile ? 34 : isTablet ? 58 : 82,
    safeTopY: isMobile ? 96 : 124,
  };
}

function makePose(
  x: number,
  y: number,
  facing: 'left' | 'right',
  state: BirdMotionPose['state'],
  durationMs: number,
  scale: number,
  tiltDeg = 0,
  opacity = 1,
  easing = 'cubic-bezier(0.22, 1, 0.36, 1)'
): BirdMotionPose {
  return { x, y, facing, state, durationMs, scale, tiltDeg, opacity, easing };
}

/**
 * Website-wide living animation director for Pip (Bird A) and Tuli (Bird B).
 * Uses direct DOM transform updates for zero-jank GPU-composited flight and
 * locks cleanly to the tilted capital "N" anchor while perched.
 */
export function LittleBirdsSystem() {
  const {
    getSignatureAnchor,
    getHelperNodes,
    getClusterContainer,
    markItemTidied,
    setSignatureCelebrating,
    setSignaturePerchDip,
    replayRequestId,
  } = useLittleBirds();

  const birdARef = useRef<HTMLDivElement>(null);
  const birdBRef = useRef<HTMLDivElement>(null);

  const [stateA, setStateA] = useState<BirdMotionPose['state']>('IDLE');
  const [stateB, setStateB] = useState<BirdMotionPose['state']>('IDLE');
  const [facingA, setFacingA] = useState<'left' | 'right'>('left');
  const [facingB, setFacingB] = useState<'left' | 'right'>('left');
  const [tiltA, setTiltA] = useState(0);
  const [tiltB, setTiltB] = useState(0);

  const [fireworksActive, setFireworksActive] = useState(false);
  const [fireworksRunId, setFireworksRunId] = useState(0);
  const [fireworksOrigin, setFireworksOrigin] = useState<{ x: number; y: number } | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const poseARef = useRef<BirdMotionPose>(makePose(1100, 140, 'left', 'IDLE', 0, 1, 0, 0));
  const poseBRef = useRef<BirdMotionPose>(makePose(1180, 160, 'left', 'IDLE', 0, 1, 0, 0));

  const timersRef = useRef<number[]>([]);
  const rafIdRef = useRef<number>(0);
  const busyRef = useRef(false);
  const anchorLockRef = useRef<'signature' | null>(null);
  const visitedRef = useRef<Set<string>>(new Set());
  const activeSequenceRef = useRef<string | null>(null);
  const lastReplayIdRef = useRef(0);
  const cursorReactCooldownRef = useRef(0);
  const hiddenRef = useRef(false);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const applyPose = useCallback((id: BirdId, pose: BirdMotionPose) => {
    const el = id === 'a' ? birdARef.current : birdBRef.current;
    if (id === 'a') {
      poseARef.current = pose;
      setStateA(pose.state);
      setFacingA(pose.facing);
      setTiltA(pose.tiltDeg);
    } else {
      poseBRef.current = pose;
      setStateB(pose.state);
      setFacingB(pose.facing);
      setTiltB(pose.tiltDeg);
    }
    if (!el) return;
    el.style.transition =
      pose.durationMs > 0
        ? `transform ${pose.durationMs}ms ${pose.easing}, opacity 380ms ease`
        : 'none';
    el.style.transform = `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px, 0) scale(${pose.scale.toFixed(2)})`;
    el.style.opacity = String(pose.opacity);
  }, []);

  /** Compute exact perch coordinates atop the tilted capital "N" */
  const getPerchPoints = useCallback(() => {
    const el = getSignatureAnchor();
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const { baseScale, isMobile } = getViewportProfile();
    // Place Pip near the top-left stroke peak of the tilted N, Tuli beside her on the right
    const gap = isMobile ? 28 : 38;
    const topY = rect.top + Math.max(2, rect.height * 0.14);
    return {
      a: { x: rect.left + rect.width * 0.28, y: topY },
      b: { x: rect.left + rect.width * 0.28 + gap, y: topY + (isMobile ? 2 : 3) },
      center: { x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.25 },
      scale: isMobile ? baseScale * 0.94 : baseScale,
      rect,
    };
  }, [getSignatureAnchor]);

  /** Keep birds locked snugly onto the N while scrolling */
  const syncPerchPosition = useCallback(() => {
    if (anchorLockRef.current !== 'signature') return;
    const pts = getPerchPoints();
    if (!pts) return;

    const elA = birdARef.current;
    const elB = birdBRef.current;
    if (elA) {
      elA.style.transition = 'none';
      elA.style.transform = `translate3d(${pts.a.x.toFixed(1)}px, ${pts.a.y.toFixed(1)}px, 0) scale(${pts.scale.toFixed(2)})`;
      poseARef.current = { ...poseARef.current, x: pts.a.x, y: pts.a.y, scale: pts.scale };
    }
    if (elB) {
      elB.style.transition = 'none';
      elB.style.transform = `translate3d(${pts.b.x.toFixed(1)}px, ${pts.b.y.toFixed(1)}px, 0) scale(${pts.scale.toFixed(2)})`;
      poseBRef.current = { ...poseBRef.current, x: pts.b.x, y: pts.b.y, scale: pts.scale };
    }
  }, [getPerchPoints]);

  /** Stop locking onto the N when birds take off for another section */
  const unlockSignature = useCallback(() => {
    anchorLockRef.current = null;
    setSignaturePerchDip(false);
    setSignatureCelebrating(false);
  }, [setSignatureCelebrating, setSignaturePerchDip]);

  /* ---------------- Signature "N" Landing + 3s Fireworks Sequence ---------------- */
  const runSignatureSequence = useCallback(
    (forceReplay = false) => {
      const pts = getPerchPoints();
      if (!pts) return;
      if (!forceReplay && visitedRef.current.has('signature')) return;

      // Guard if scrolled completely off-screen
      if (!forceReplay && (pts.rect.bottom < 40 || pts.rect.top > window.innerHeight - 60)) return;

      visitedRef.current.add('signature');
      clearTimers();
      busyRef.current = true;
      activeSequenceRef.current = 'signature';
      anchorLockRef.current = null;

      if (reducedMotion) {
        anchorLockRef.current = 'signature';
        applyPose('a', makePose(pts.a.x, pts.a.y, 'right', 'PERCHED', 0, pts.scale, 0, 1));
        applyPose('b', makePose(pts.b.x, pts.b.y, 'left', 'PERCHED', 0, pts.scale, 0, 1));
        if (forceReplay) {
          setFireworksOrigin(pts.center);
          setFireworksRunId((n) => n + 1);
          setFireworksActive(true);
          setSignatureCelebrating(true);
          schedule(() => {
            setFireworksActive(false);
            setSignatureCelebrating(false);
            busyRef.current = false;
            activeSequenceRef.current = null;
          }, 2400);
        } else {
          busyRef.current = false;
          activeSequenceRef.current = null;
        }
        return;
      }

      const vp = getViewportProfile();

      // 1. Approach from different directions toward the signature
      const approachAStart = { x: Math.min(vp.w - 40, pts.a.x + 180), y: Math.max(80, pts.a.y - 110) };
      const approachBStart = { x: Math.max(30, pts.b.x - 190), y: Math.max(90, pts.b.y - 95) };

      applyPose('a', makePose(approachAStart.x, approachAStart.y, 'left', 'FLYING', 900, pts.scale, -8, 1));
      applyPose('b', makePose(approachBStart.x, approachBStart.y, 'right', 'FOLLOWING', 950, pts.scale, 6, 1));

      // 2. Bird A briefly inspects right side of the signature, Bird B hovers behind
      schedule(() => {
        const fresh = getPerchPoints();
        if (!fresh) return;
        applyPose(
          'a',
          makePose(fresh.a.x + 68, fresh.a.y - 26, 'left', 'INTERACTING', 680, fresh.scale, -4, 1)
        );
        applyPose(
          'b',
          makePose(fresh.b.x - 76, fresh.b.y - 36, 'right', 'HOVERING', 760, fresh.scale, 4, 1)
        );
      }, 920);

      // 3. Bird A descends gently onto the top of the capital N
      schedule(() => {
        const fresh = getPerchPoints();
        if (!fresh) return;
        applyPose('a', makePose(fresh.a.x, fresh.a.y - 14, 'right', 'LANDING', 460, fresh.scale, 10, 1));
      }, 1680);

      // 4. Bird A perches; Bird B follows onto the perch beside her
      schedule(() => {
        const fresh = getPerchPoints();
        if (!fresh) return;
        applyPose('a', makePose(fresh.a.x, fresh.a.y, 'right', 'PERCHED', 240, fresh.scale, 0, 1));
        setSignaturePerchDip(true);
        applyPose('b', makePose(fresh.b.x, fresh.b.y - 14, 'left', 'LANDING', 500, fresh.scale, -9, 1));
      }, 2140);

      // 5. Both birds settled & balancing gently
      schedule(() => {
        const fresh = getPerchPoints();
        if (!fresh) return;
        anchorLockRef.current = 'signature';
        applyPose('a', makePose(fresh.a.x, fresh.a.y, 'right', 'PERCHED', 0, fresh.scale, 0, 1));
        applyPose('b', makePose(fresh.b.x, fresh.b.y, 'left', 'PERCHED', 220, fresh.scale, 0, 1));
        schedule(() => setSignaturePerchDip(false), 320);
      }, 2660);

      // 6. Brief anticipation beat, then 3-second Fireworks Celebration!
      schedule(() => {
        const fresh = getPerchPoints();
        if (!fresh) return;
        setFireworksOrigin(fresh.center);
        setFireworksRunId((n) => n + 1);
        setFireworksActive(true);
        setSignatureCelebrating(true);
        applyPose('a', makePose(fresh.a.x, fresh.a.y, 'right', 'CELEBRATING', 0, fresh.scale, -4, 1));
        applyPose('b', makePose(fresh.b.x, fresh.b.y, 'left', 'CELEBRATING', 0, fresh.scale, 4, 1));
      }, 3080);

      // 7. Celebration ends gracefully after ~3 seconds; birds settle resting on N
      schedule(() => {
        const fresh = getPerchPoints();
        setFireworksActive(false);
        setSignatureCelebrating(false);
        if (fresh) {
          applyPose('a', makePose(fresh.a.x, fresh.a.y, 'right', 'RESTING', 220, fresh.scale, 0, 1));
          applyPose('b', makePose(fresh.b.x, fresh.b.y, 'left', 'RESTING', 220, fresh.scale, 0, 1));
        }
        busyRef.current = false;
        activeSequenceRef.current = null;
      }, 6120);
    },
    [
      applyPose,
      clearTimers,
      getPerchPoints,
      reducedMotion,
      schedule,
      setSignatureCelebrating,
      setSignaturePerchDip,
    ]
  );

  /* ---------------- The Little Helpers — Decorative Tidying Sequence ---------------- */
  const runHelperSequence = useCallback(
    (cluster: HelperClusterId) => {
      if (reducedMotion || busyRef.current) return;
      const key = `helper-${cluster}`;
      if (visitedRef.current.has(key)) return;

      const container = getClusterContainer(cluster);
      if (!container) return;
      const cRect = container.getBoundingClientRect();
      if (cRect.bottom < 40 || cRect.top > window.innerHeight - 60) return;

      const specs = HELPER_CLUSTERS[cluster];
      const nodes = getHelperNodes(cluster);
      const vp = getViewportProfile();

      const targetOf = (idx: number) => {
        const s = specs[idx];
        const el = nodes[s.id];
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          spec: s,
          startX: r.left + r.width / 2 + s.scatterX,
          startY: r.top + r.height / 2 + s.scatterY,
          endX: r.left + r.width / 2,
          endY: r.top + r.height / 2,
        };
      };

      const t0 = targetOf(0);
      const t1 = targetOf(1);
      const t2 = targetOf(2);
      if (!t0 || !t1 || !t2) return;

      visitedRef.current.add(key);
      clearTimers();
      unlockSignature();
      busyRef.current = true;
      activeSequenceRef.current = key;

      // 1. Bird A spots item 0, Bird B flies closer to item 1
      applyPose(
        'a',
        makePose(t0.startX - 18, t0.startY - 6, 'right', 'FLYING', 950, vp.baseScale, -6, 1)
      );
      applyPose(
        'b',
        makePose(t1.startX + 26, t1.startY - 12, 'left', 'FOLLOWING', 1100, vp.baseScale, 5, 1)
      );

      // 2. Bird A hovers & nudges item 0 neatly into place
      schedule(() => {
        applyPose('a', makePose(t0.endX - 14, t0.endY - 4, 'right', 'ARRANGING', 520, vp.baseScale, 5, 1));
        markItemTidied(t0.spec.id);
      }, 1020);

      // 3. Bird B nudges item 1 home; Bird A heads for item 2
      schedule(() => {
        applyPose('b', makePose(t1.endX + 12, t1.endY - 2, 'left', 'ARRANGING', 560, vp.baseScale, -5, 1));
        markItemTidied(t1.spec.id);
        applyPose('a', makePose(t2.startX + 16, t2.startY - 6, 'left', 'FLYING', 680, vp.baseScale, -5, 1));
      }, 1580);

      // 4. Bird A nudges item 2 into place
      schedule(() => {
        applyPose('a', makePose(t2.endX + 12, t2.endY - 2, 'left', 'ARRANGING', 520, vp.baseScale, -4, 1));
        markItemTidied(t2.spec.id);
      }, 2280);

      // 5. Both birds briefly admire the neat little arrangement
      schedule(() => {
        applyPose('a', makePose(t2.endX + 22, t2.endY - 20, 'left', 'INTERACTING', 420, vp.baseScale, 0, 1));
        applyPose('b', makePose(t0.endX - 24, t0.endY - 18, 'right', 'INTERACTING', 420, vp.baseScale, 0, 1));
      }, 2880);

      // 6. Fly away peacefully to the side margin
      schedule(() => {
        applyPose('a', makePose(vp.safeRightX, vp.safeTopY + 34, 'right', 'FLYING', 1200, vp.baseScale, -8, 1));
        applyPose('b', makePose(vp.safeRightX - 38, vp.safeTopY + 62, 'right', 'FOLLOWING', 1350, vp.baseScale, -5, 1));
      }, 3620);

      schedule(() => {
        applyPose('a', makePose(vp.safeRightX, vp.safeTopY + 34, 'left', 'RESTING', 250, vp.baseScale, 0, 1));
        applyPose('b', makePose(vp.safeRightX - 38, vp.safeTopY + 62, 'left', 'RESTING', 250, vp.baseScale, 0, 1));
        busyRef.current = false;
        activeSequenceRef.current = null;
      }, 5000);
    },
    [
      applyPose,
      clearTimers,
      getClusterContainer,
      getHelperNodes,
      markItemTidied,
      reducedMotion,
      schedule,
      unlockSignature,
    ]
  );

  /* ---------------- Subtle Scroll-Aware Section Flights ---------------- */
  const glideForSection = useCallback(
    (sectionId: string) => {
      if (reducedMotion || hiddenRef.current) return;
      if (busyRef.current) return;

      // Never pull the birds off the N during celebration
      const vp = getViewportProfile();

      if (sectionId === 'home') {
        unlockSignature();
        if (visitedRef.current.has('home-intro')) {
          applyPose('a', makePose(vp.safeRightX, vp.safeTopY + 12, 'left', 'FLYING', 1200, vp.baseScale, -4, 1));
          applyPose('b', makePose(vp.safeRightX - 42, vp.safeTopY + 34, 'left', 'FOLLOWING', 1350, vp.baseScale, -2, 1));
          schedule(() => {
            if (busyRef.current) return;
            applyPose('a', makePose(vp.safeRightX, vp.safeTopY + 12, 'left', 'RESTING', 220, vp.baseScale, 0, 1));
            applyPose('b', makePose(vp.safeRightX - 42, vp.safeTopY + 34, 'right', 'RESTING', 220, vp.baseScale, 0, 1));
          }, 1360);
          return;
        }
        visitedRef.current.add('home-intro');
        busyRef.current = true;
        applyPose('a', makePose(vp.w + 48, vp.safeTopY + 24, 'left', 'FLYING', 0, vp.baseScale, 0, 0));
        applyPose('b', makePose(vp.w + 96, vp.safeTopY + 46, 'left', 'FOLLOWING', 0, vp.baseScale, 0, 0));

        schedule(() => {
          applyPose('a', makePose(vp.safeRightX - (vp.isMobile ? 20 : 120), vp.safeTopY + 6, 'left', 'FLYING', 1450, vp.baseScale, -6, 1));
          applyPose('b', makePose(vp.safeRightX - (vp.isMobile ? 6 : 62), vp.safeTopY + 32, 'left', 'FOLLOWING', 1650, vp.baseScale, -4, 1));
        }, 650);

        schedule(() => {
          applyPose('a', makePose(vp.safeRightX, vp.safeTopY + 18, 'right', 'RESTING', 900, vp.baseScale, 0, 1));
          applyPose('b', makePose(vp.safeRightX - 44, vp.safeTopY + 24, 'left', 'RESTING', 950, vp.baseScale, 0, 1));
          busyRef.current = false;
        }, 2350);
        return;
      }

      if (sectionId === 'education' || sectionId === 'achievements') {
        if (anchorLockRef.current === 'signature') unlockSignature();
        if (visitedRef.current.has(`glide-${sectionId}`)) return;
        visitedRef.current.add(`glide-${sectionId}`);
        busyRef.current = true;

        // Playful opposite-direction crossover meeting mid-air!
        const meetX = vp.isMobile ? vp.w * 0.62 : vp.w * 0.78;
        const meetY = vp.safeTopY + (sectionId === 'education' ? 28 : 54);
        applyPose('a', makePose(meetX - 24, meetY - 8, 'right', 'FLYING', 1200, vp.baseScale, 5, 1));
        applyPose('b', makePose(meetX + 26, meetY + 6, 'left', 'FLYING', 1200, vp.baseScale, -5, 1));

        schedule(() => {
          applyPose('a', makePose(meetX - 18, meetY - 12, 'right', 'INTERACTING', 380, vp.baseScale, 0, 1));
          applyPose('b', makePose(meetX + 22, meetY + 2, 'left', 'INTERACTING', 380, vp.baseScale, 0, 1));
        }, 1240);

        schedule(() => {
          applyPose('a', makePose(vp.safeRightX, meetY + 24, 'left', 'RESTING', 1000, vp.baseScale, 0, 1));
          applyPose('b', makePose(vp.safeRightX - 42, meetY + 34, 'left', 'RESTING', 1120, vp.baseScale, 0, 1));
          busyRef.current = false;
        }, 1900);
        return;
      }

      if (sectionId === 'open-source' || sectionId === 'writing') {
        if (anchorLockRef.current === 'signature') unlockSignature();
        if (visitedRef.current.has(`peek-${sectionId}`)) return;
        visitedRef.current.add(`peek-${sectionId}`);
        busyRef.current = true;

        // Small surprise: Pip briefly peeks behind the edge and reappears higher
        const baseY = vp.safeTopY + (sectionId === 'writing' ? 40 : 120);
        applyPose('a', makePose(vp.w + 40, baseY, 'right', 'FLYING', 800, vp.baseScale, 6, 0.1));
        applyPose('b', makePose(vp.safeRightX - 18, baseY - 22, 'right', 'HOVERING', 900, vp.baseScale, -3, 1));

        schedule(() => {
          applyPose('a', makePose(vp.safeRightX - 52, baseY - 46, 'left', 'FLYING', 950, vp.baseScale, -6, 1));
          applyPose('b', makePose(vp.safeRightX - 12, baseY - 26, 'left', 'INTERACTING', 700, vp.baseScale, 0, 1));
        }, 1150);

        schedule(() => {
          applyPose('a', makePose(vp.safeRightX - 52, baseY - 46, 'right', 'RESTING', 250, vp.baseScale, 0, 1));
          applyPose('b', makePose(vp.safeRightX - 12, baseY - 26, 'left', 'RESTING', 250, vp.baseScale, 0, 1));
          busyRef.current = false;
        }, 2150);
        return;
      }

      if (sectionId === 'off-the-clock' || sectionId === 'contact') {
        if (anchorLockRef.current === 'signature') unlockSignature();
        const edgeY = sectionId === 'contact' ? vp.safeTopY + 14 : vp.safeTopY + 38;
        applyPose('a', makePose(vp.safeRightX, edgeY, 'left', 'FLYING', 1100, vp.baseScale, -4, 0.96));
        applyPose('b', makePose(vp.safeRightX - 42, edgeY + 14, 'left', 'FOLLOWING', 1240, vp.baseScale, -2, 0.96));
        schedule(() => {
          if (busyRef.current) return;
          applyPose('a', makePose(vp.safeRightX, edgeY, 'left', 'RESTING', 220, vp.baseScale, 0, 0.96));
          applyPose('b', makePose(vp.safeRightX - 42, edgeY + 14, 'left', 'RESTING', 220, vp.baseScale, 0, 0.96));
        }, 1260);
      }
    },
    [applyPose, reducedMotion, schedule, unlockSignature]
  );

  /* ---------------- Media Query & Visibility Handling ---------------- */
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);

    const onVisibility = () => {
      hiddenRef.current = document.hidden;
      if (document.hidden) {
        clearTimers();
        busyRef.current = false;
        setFireworksActive(false);
        setSignatureCelebrating(false);
        setSignaturePerchDip(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      mq.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [clearTimers, setSignatureCelebrating, setSignaturePerchDip]);

  /* ---------------- Scroll Listener to Keep Perched Birds Glued to N ---------------- */
  useEffect(() => {
    const onScrollOrResize = () => {
      if (anchorLockRef.current !== 'signature') return;
      if (rafIdRef.current) return;
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = 0;
        syncPerchPosition();
      });
    };
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafIdRef.current) window.cancelAnimationFrame(rafIdRef.current);
    };
  }, [syncPerchPosition]);

  /* ---------------- Subtle Desktop Cursor Reaction ---------------- */
  useEffect(() => {
    if (reducedMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const onMove = (e: PointerEvent) => {
      if (busyRef.current) return;
      const now = performance.now();
      if (now - cursorReactCooldownRef.current < 1500) return;

      const checkBird = (id: BirdId, p: BirdMotionPose) => {
        if (p.state !== 'RESTING' && p.state !== 'PERCHED') return false;
        const dx = e.clientX - p.x;
        const dy = e.clientY - (p.y - 16);
        if (Math.hypot(dx, dy) > 84) return false;

        cursorReactCooldownRef.current = now;
        const lookDir: 'left' | 'right' = dx >= 0 ? 'right' : 'left';
        const hopPose: BirdMotionPose = {
          ...p,
          y: p.y - 10,
          facing: lookDir,
          state: 'INTERACTING',
          durationMs: 240,
          tiltDeg: lookDir === 'right' ? 6 : -6,
        };
        applyPose(id, hopPose);
        schedule(() => {
          applyPose(id, { ...p, facing: lookDir, state: p.state, durationMs: 260, tiltDeg: 0 });
        }, 560);
        return true;
      };

      if (!checkBird('a', poseARef.current)) {
        checkBird('b', poseBRef.current);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [applyPose, reducedMotion, schedule]);

  /* ---------------- Main Section & Anchor Intersection Observers ---------------- */
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    // Initial Hero greeting shortly after mount (unless reduced motion)
    if (reducedMotion) {
      const pts = getPerchPoints();
      if (pts) {
        anchorLockRef.current = 'signature';
        applyPose('a', makePose(pts.a.x, pts.a.y, 'right', 'PERCHED', 0, pts.scale, 0, 1));
        applyPose('b', makePose(pts.b.x, pts.b.y, 'left', 'PERCHED', 0, pts.scale, 0, 1));
      }
    } else if (window.scrollY < 420) {
      glideForSection('home');
    }

    const sectionIds = [
      'home',
      'education',
      'achievements',
      'open-source',
      'writing',
      'off-the-clock',
      'contact',
    ];

    const secObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.22) {
            glideForSection(entry.target.id);
          }
        });
      },
      { threshold: [0.22, 0.45] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) secObserver.observe(el);
    });

    // Dedicated observer for the tilted capital "N" signature anchor
    const sigAnchor = getSignatureAnchor();
    let sigObserver: IntersectionObserver | null = null;
    if (sigAnchor) {
      sigObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            runSignatureSequence(false);
          }
        },
        { threshold: 0.65, rootMargin: '-8% 0px -14% 0px' }
      );
      sigObserver.observe(sigAnchor);
    }

    // Dedicated observers for the two decorative Helper clusters
    const helperObservers: IntersectionObserver[] = [];
    (['skills', 'projects'] as HelperClusterId[]).forEach((cluster) => {
      const el = getClusterContainer(cluster);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            runHelperSequence(cluster);
          }
        },
        { threshold: 0.6, rootMargin: '-5% 0px -15% 0px' }
      );
      obs.observe(el);
      helperObservers.push(obs);
    });

    return () => {
      secObserver.disconnect();
      sigObserver?.disconnect();
      helperObservers.forEach((o) => o.disconnect());
      clearTimers();
    };
  }, [
    applyPose,
    clearTimers,
    getClusterContainer,
    getPerchPoints,
    getSignatureAnchor,
    glideForSection,
    reducedMotion,
    runHelperSequence,
    runSignatureSequence,
  ]);

  /* ---------------- Manual Replay Trigger from Signature ---------------- */
  useEffect(() => {
    if (replayRequestId === 0 || replayRequestId === lastReplayIdRef.current) return;
    lastReplayIdRef.current = replayRequestId;
    runSignatureSequence(true);
  }, [replayRequestId, runSignatureSequence]);

  return (
    <>
      <div
        aria-hidden="true"
        className="lb-layer pointer-events-none fixed inset-0 z-[45] overflow-hidden select-none no-print"
      >
        <div
          ref={birdARef}
          className="lb-actor fixed left-0 top-0 opacity-0"
          style={{ willChange: 'transform, opacity' }}
        >
          <div className="lb-feet-pivot">
            <BirdCharacter id="a" state={stateA} facing={facingA} tiltDeg={tiltA} />
          </div>
        </div>

        <div
          ref={birdBRef}
          className="lb-actor fixed left-0 top-0 opacity-0"
          style={{ willChange: 'transform, opacity' }}
        >
          <div className="lb-feet-pivot">
            <BirdCharacter id="b" state={stateB} facing={facingB} tiltDeg={tiltB} />
          </div>
        </div>
      </div>

      <FireworksCelebration
        active={fireworksActive}
        runId={fireworksRunId}
        reducedMotion={reducedMotion}
        origin={fireworksOrigin}
      />
    </>
  );
}
