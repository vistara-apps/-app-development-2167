import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { Loader, CheckCircle, Eye, EyeOff } from 'lucide-react'

// Mock layers data for demonstration
const mockLayers = [
  {
    layerId: 'layer-1',
    layerName: 'Background',
    assetUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=200&h=200&fit=crop',
    rarityPercentage: 25
  },
  {
    layerId: 'layer-2',
    layerName: 'Character Body',
    assetUrl: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=200&h=200&fit=crop',
    rarityPercentage: 25
  },
  {
    layerId: 'layer-3',
    layerName: 'Hat',
    assetUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=200&h=200&fit=crop',
    rarityPercentage: 25
  },
  {
    layerId: 'layer-4',
    layerName: 'Accessories',
    assetUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=200&h=200&fit=crop',
    rarityPercentage: 25
  }
]

export default function LayerExtractor({ project }) {
  const [isExtracting, setIsExtracting] = useState(false)
  const [extractedLayers, setExtractedLayers] = useState([])
  const [visibleLayers, setVisibleLayers] = useState(new Set())
  const { dispatch } = useApp()
  
  useEffect(() => {
    if (project.extractionStatus === 'pending') {
      extractLayers()
    } else if (project.layers?.length > 0) {
      setExtractedLayers(project.layers)
      setVisibleLayers(new Set(project.layers.map(l => l.layerId)))
    }
  }, [project])
  
  const extractLayers = async () => {
    setIsExtracting(true)
    
    // Simulate layer extraction process
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const layers = mockLayers.map(layer => ({
      ...layer,
      projectId: project.projectId
    }))
    
    setExtractedLayers(layers)
    setVisibleLayers(new Set(layers.map(l => l.layerId)))
    
    dispatch({
      type: 'ADD_LAYERS',
      payload: layers
    })
    
    dispatch({
      type: 'UPDATE_PROJECT',
      payload: {
        projectId: project.projectId,
        updates: {
          extractionStatus: 'completed',
          layers: layers
        }
      }
    })
    
    setIsExtracting(false)
  }
  
  const toggleLayerVisibility = (layerId) => {
    setVisibleLayers(prev => {
      const newSet = new Set(prev)
      if (newSet.has(layerId)) {
        newSet.delete(layerId)
      } else {
        newSet.add(layerId)
      }
      return newSet
    })
  }
  
  if (project.extractionStatus === 'completed' && extractedLayers.length > 0) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Preview */}
        <div className="card p-6">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold text-dark-textPrimary">Layer Preview</h3>
          </div>
          
          <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden relative">
            <img
              src={project.artworkFileUrl}
              alt="Original artwork"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <p className="text-white text-center">
                Original Artwork<br />
                <span className="text-sm opacity-75">{extractedLayers.length} layers extracted</span>
              </p>
            </div>
          </div>
        </div>
        
        {/* Extracted Layers */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">
            Extracted Layers ({extractedLayers.length})
          </h3>
          
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {extractedLayers.map((layer) => (
              <div key={layer.layerId} className="flex items-center space-x-4 p-3 bg-gray-800 rounded-md">
                <img
                  src={layer.assetUrl}
                  alt={layer.layerName}
                  className="w-12 h-12 rounded object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-dark-textPrimary">{layer.layerName}</h4>
                  <p className="text-sm text-dark-textSecondary">Layer asset</p>
                </div>
                <button
                  onClick={() => toggleLayerVisibility(layer.layerId)}
                  className="p-2 hover:bg-gray-700 rounded transition-colors"
                >
                  {visibleLayers.has(layer.layerId) ? (
                    <Eye className="h-4 w-4 text-dark-textSecondary" />
                  ) : (
                    <EyeOff className="h-4 w-4 text-dark-textSecondary" />
                  )}
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-green-900/20 border border-green-700 rounded-md">
            <p className="text-green-400 text-sm">
              ✅ Layer extraction completed successfully! You can now configure rarity settings.
            </p>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Original Artwork */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">Original Artwork</h3>
        <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden">
          <img
            src={project.artworkFileUrl}
            alt={project.projectName}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      {/* Extraction Process */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">Layer Extraction</h3>
        
        {isExtracting ? (
          <div className="text-center py-12">
            <Loader className="h-12 w-12 text-accent animate-spin mx-auto mb-4" />
            <h4 className="text-lg font-medium text-dark-textPrimary mb-2">
              Extracting Layers...
            </h4>
            <p className="text-dark-textSecondary">
              Our AI is analyzing your artwork and separating individual layers.
              This may take a few moments.
            </p>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Loader className="h-8 w-8 text-accent" />
            </div>
            <h4 className="text-lg font-medium text-dark-textPrimary mb-2">
              Ready to Extract Layers
            </h4>
            <p className="text-dark-textSecondary mb-6">
              Click the button below to start the automated layer extraction process.
            </p>
            <button
              onClick={extractLayers}
              className="btn-primary"
            >
              Start Extraction
            </button>
          </div>
        )}
      </div>
    </div>
  )
}