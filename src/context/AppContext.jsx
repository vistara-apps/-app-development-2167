import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user-1',
    email: 'creator@example.com',
    subscriptionTier: 'Pro'
  },
  projects: [],
  collections: [],
  currentProject: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'CREATE_PROJECT':
      const newProject = {
        projectId: `project-${Date.now()}`,
        userId: state.user.userId,
        projectName: action.payload.name,
        artworkFileUrl: action.payload.fileUrl,
        extractionStatus: 'pending',
        rarityConfig: {},
        layers: [],
        createdAt: new Date().toISOString()
      }
      return {
        ...state,
        projects: [...state.projects, newProject],
        currentProject: newProject
      }
    
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(p => 
          p.projectId === action.payload.projectId 
            ? { ...p, ...action.payload.updates }
            : p
        ),
        currentProject: state.currentProject?.projectId === action.payload.projectId
          ? { ...state.currentProject, ...action.payload.updates }
          : state.currentProject
      }
    
    case 'SET_CURRENT_PROJECT':
      return {
        ...state,
        currentProject: state.projects.find(p => p.projectId === action.payload) || null
      }
    
    case 'ADD_LAYERS':
      return {
        ...state,
        currentProject: state.currentProject ? {
          ...state.currentProject,
          layers: action.payload,
          extractionStatus: 'completed'
        } : state.currentProject
      }
    
    case 'UPDATE_RARITY_CONFIG':
      return {
        ...state,
        currentProject: state.currentProject ? {
          ...state.currentProject,
          rarityConfig: { ...state.currentProject.rarityConfig, ...action.payload }
        } : state.currentProject
      }
    
    case 'CREATE_COLLECTION':
      const newCollection = {
        collectionId: `collection-${Date.now()}`,
        projectId: action.payload.projectId,
        collectionName: action.payload.name,
        symbol: action.payload.symbol,
        chain: action.payload.chain,
        contractAddress: `0x${Math.random().toString(16).substr(2, 40)}`,
        mintedCount: action.payload.totalEditions,
        totalEditions: action.payload.totalEditions,
        royalties: action.payload.royalties,
        createdAt: new Date().toISOString()
      }
      return {
        ...state,
        collections: [...state.collections, newCollection]
      }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)
  
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}