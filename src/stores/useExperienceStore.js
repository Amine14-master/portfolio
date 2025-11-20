import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'

const initialState = Object.freeze({
  loadingState: {
    sceneReady: false,
    interfaceReady: false,
  },
  progress: {
    visitedNodes: [],
    collectedArtifacts: [],
  },
  player: {
    inputScheme: 'keyboard',
    isMobile: false,
    movement2D: { x: 0, z: 0, magnitude: 0 },
  },
  focusTarget: null,
  experienceStarted: false,
})

export const useExperienceStore = create(
  subscribeWithSelector((set, get) => ({
    loadingState: { ...initialState.loadingState },
    progress: { ...initialState.progress },
    player: { ...initialState.player },
    activeOverlay: null,
    focusTarget: initialState.focusTarget,
    experienceStarted: initialState.experienceStarted,
    setSceneReady: () =>
      set((state) => ({
        loadingState: { ...state.loadingState, sceneReady: true },
      })),
    setInterfaceReady: () =>
      set((state) => ({
        loadingState: { ...state.loadingState, interfaceReady: true },
      })),
    registerNodeVisit: (nodeId) =>
      set((state) => ({
        progress: {
          ...state.progress,
          visitedNodes: state.progress.visitedNodes.includes(nodeId)
            ? state.progress.visitedNodes
            : [...state.progress.visitedNodes, nodeId],
        },
      })),
    registerArtifactCollect: (artifactId) =>
      set((state) => ({
        progress: {
          ...state.progress,
          collectedArtifacts: state.progress.collectedArtifacts.includes(artifactId)
            ? state.progress.collectedArtifacts
            : [...state.progress.collectedArtifacts, artifactId],
        },
      })),
    setInputScheme: (scheme) =>
      set((state) => ({
        player: { ...state.player, inputScheme: scheme },
      })),
    setMobile: (isMobile) =>
      set((state) => ({
        player: { ...state.player, isMobile },
      })),
    setAnalogVector: (vector) =>
      set((state) => ({
        player: { ...state.player, movement2D: vector },
      })),
    setActiveOverlay: (overlay) => set({ activeOverlay: overlay }),
    clearOverlay: () => set({ activeOverlay: null }),
    setFocusTarget: (target) => set({ focusTarget: target }),
    startExperience: () => set({ experienceStarted: true }),
    triggerInteraction: () => {
      const { focusTarget } = get()
      if (!focusTarget) return

      if (focusTarget.type === 'contact') {
        set({ activeOverlay: { type: 'contact' }, focusTarget: null })
        return
      }

      set({ activeOverlay: { type: focusTarget.type, id: focusTarget.id }, focusTarget: null })
    },
    resetProgress: () =>
      set({
        loadingState: { ...initialState.loadingState },
        progress: { ...initialState.progress },
        activeOverlay: null,
        focusTarget: null,
        experienceStarted: false,
      }),
    getSnapshot: () => get(),
  }))
)
