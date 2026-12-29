import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { HelperClusterId } from './types';

interface HelperNodeMap {
  [itemId: string]: HTMLElement | null;
}

interface LittleBirdsContextValue {
  /** Register the tilted capital "N" perch anchor in the About Me signature */
  registerSignatureAnchor: (el: HTMLElement | null) => void;
  getSignatureAnchor: () => HTMLElement | null;
  /** Register a designated decorative helper object in a cluster */
  registerHelperNode: (cluster: HelperClusterId, itemId: string, el: HTMLElement | null) => void;
  getHelperNodes: (cluster: HelperClusterId) => HelperNodeMap;
  /** Register cluster container element for visibility checks */
  registerClusterContainer: (cluster: HelperClusterId, el: HTMLElement | null) => void;
  getClusterContainer: (cluster: HelperClusterId) => HTMLElement | null;
  /** True once a specific helper item has been tidied into its final spot */
  tidiedItems: Record<string, boolean>;
  markItemTidied: (itemId: string) => void;
  /** True while the birds are perched/celebrating on the capital N */
  signatureCelebrating: boolean;
  setSignatureCelebrating: (v: boolean) => void;
  signaturePerchDip: boolean;
  setSignaturePerchDip: (v: boolean) => void;
  /** Manual replay counter triggered by clicking the subtle signature control */
  replayRequestId: number;
  requestSignatureReplay: () => void;
}

const LittleBirdsContext = createContext<LittleBirdsContextValue | null>(null);

export function LittleBirdsProvider({ children }: { children: ReactNode }) {
  const signatureAnchorRef = useRef<HTMLElement | null>(null);
  const helperNodesRef = useRef<Record<HelperClusterId, HelperNodeMap>>({
    skills: {},
    projects: {},
  });
  const clusterContainersRef = useRef<Record<HelperClusterId, HTMLElement | null>>({
    skills: null,
    projects: null,
  });

  const [tidiedItems, setTidiedItems] = useState<Record<string, boolean>>({});
  const [signatureCelebrating, setSignatureCelebrating] = useState(false);
  const [signaturePerchDip, setSignaturePerchDip] = useState(false);
  const [replayRequestId, setReplayRequestId] = useState(0);

  const registerSignatureAnchor = useCallback((el: HTMLElement | null) => {
    signatureAnchorRef.current = el;
  }, []);

  const getSignatureAnchor = useCallback(() => signatureAnchorRef.current, []);

  const registerHelperNode = useCallback(
    (cluster: HelperClusterId, itemId: string, el: HTMLElement | null) => {
      if (el) {
        helperNodesRef.current[cluster][itemId] = el;
      } else {
        delete helperNodesRef.current[cluster][itemId];
      }
    },
    []
  );

  const getHelperNodes = useCallback((cluster: HelperClusterId) => helperNodesRef.current[cluster], []);

  const registerClusterContainer = useCallback(
    (cluster: HelperClusterId, el: HTMLElement | null) => {
      clusterContainersRef.current[cluster] = el;
    },
    []
  );

  const getClusterContainer = useCallback(
    (cluster: HelperClusterId) => clusterContainersRef.current[cluster],
    []
  );

  const markItemTidied = useCallback((itemId: string) => {
    setTidiedItems((prev) => (prev[itemId] ? prev : { ...prev, [itemId]: true }));
  }, []);

  const requestSignatureReplay = useCallback(() => {
    setReplayRequestId((n) => n + 1);
  }, []);

  return (
    <LittleBirdsContext.Provider
      value={{
        registerSignatureAnchor,
        getSignatureAnchor,
        registerHelperNode,
        getHelperNodes,
        registerClusterContainer,
        getClusterContainer,
        tidiedItems,
        markItemTidied,
        signatureCelebrating,
        setSignatureCelebrating,
        signaturePerchDip,
        setSignaturePerchDip,
        replayRequestId,
        requestSignatureReplay,
      }}
    >
      {children}
    </LittleBirdsContext.Provider>
  );
}

export function useLittleBirds() {
  const ctx = useContext(LittleBirdsContext);
  if (!ctx) {
    throw new Error('useLittleBirds must be used inside LittleBirdsProvider');
  }
  return ctx;
}
