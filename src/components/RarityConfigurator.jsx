import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import RaritySlider from '../components/RaritySlider'
import { Settings, BarChart3, Shuffle } from 'lucide-react'

export default function RarityConfigurator({ project }) {
  const [rarityConfig, setRarityConfig] = useState({})
  const [previewGeneration, setPreviewGeneration] = useState(false)
  const { dispatch } = useApp()
  
  useEffect(() => {
    if (project.rarityConfig) {
      setRarityConfig(project.rarityConfig)
    } else {
      // Initialize with equal distribution
      const initialConfig = {}
      project.layers?.forEach(layer => {
        initialConfig[layer.layerId] = layer.rarityPercentage || 25
      })
      setRarityConfig(initialConfig)
    }
  }, [project])
  
  const updateRarity = (layerId, percentage) => {
    const newConfig = { ...rarityConfig, [layerId]: percentage }
    setRarityConfig(newConfig)
    
    dispatch({
      type: 'UPDATE_RARITY_CONFIG',
      payload: newConfig
    })
  }
  
  const generatePreview = async () => {
    setPreviewGeneration(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setPreviewGeneration(false)
  }
  
  const resetToEqual = () => {
    const equalPercentage = Math.floor(100 / (project.layers?.length || 1))
    const newConfig = {}
    project.layers?.forEach(layer => {
      newConfig[layer.layerId] = equalPercentage
    })
    setRarityConfig(newConfig)
    
    dispatch({
      type: 'UPDATE_RARITY_CONFIG',
      payload: newConfig
    })
  }
  
  const totalPercentage = Object.values(rarityConfig).reduce((sum, val) => sum + val, 0)
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Rarity Controls */}
      <div className="lg:col-span-2 space-y-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Settings className="h-5 w-5 text-accent" />
              <h3 className="text-lg font-semibold text-dark-textPrimary">Configure Layer Rarity</h3>
            </div>
            <button
              onClick={resetToEqual}
              className="btn-secondary text-sm"
            >
              <Shuffle className="h-4 w-4 mr-2" />
              Reset to Equal
            </button>
          </div>
          
          <div className="space-y-6">
            {project.layers?.map((layer) => (
              <div key={layer.layerId} className="space-y-3">
                <div className="flex items-center space-x-4">
                  <img
                    src={layer.assetUrl}
                    alt={layer.layerName}
                    className="w-12 h-12 rounded object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-dark-textPrimary">{layer.layerName}</h4>
                    <p className="text-sm text-dark-textSecondary">
                      Rarity: {rarityConfig[layer.layerId] || 0}%
                    </p>
                  </div>
                </div>
                
                <RaritySlider
                  value={rarityConfig[layer.layerId] || 0}
                  onChange={(value) => updateRarity(layer.layerId, value)}
                  min={1}
                  max={100}
                />
              </div>
            ))}
          </div>
          
          {/* Total Validation */}
          <div className={`mt-6 p-4 rounded-md border ${
            Math.abs(totalPercentage - 100) < 5
              ? 'bg-green-900/20 border-green-700'
              : 'bg-yellow-900/20 border-yellow-700'
          }`}>
            <p className={`text-sm ${
              Math.abs(totalPercentage - 100) < 5 ? 'text-green-400' : 'text-yellow-400'
            }`}>
              Total rarity percentage: {totalPercentage}%
              {Math.abs(totalPercentage - 100) >= 5 && (
                <span className="block mt-1">
                  Tip: Percentages don't need to equal 100%, but closer values create more balanced collections.
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
      
      {/* Preview & Statistics */}
      <div className="space-y-6">
        <div className="card p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-5 w-5 text-accent" />
            <h3 className="text-lg font-semibold text-dark-textPrimary">Rarity Distribution</h3>
          </div>
          
          <div className="space-y-4">
            {project.layers?.map((layer) => {
              const percentage = rarityConfig[layer.layerId] || 0
              return (
                <div key={layer.layerId} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-textPrimary">{layer.layerName}</span>
                    <span className="text-dark-textSecondary">{percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">Collection Preview</h3>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-gray-800 rounded-md flex items-center justify-center">
                <span className="text-dark-textSecondary text-xs">#{i}</span>
              </div>
            ))}
          </div>
          
          <button
            onClick={generatePreview}
            disabled={previewGeneration}
            className="btn-primary w-full disabled:opacity-50"
          >
            {previewGeneration ? 'Generating...' : 'Generate Preview'}
          </button>
          
          <p className="text-xs text-dark-textSecondary mt-3 text-center">
            Preview shows how rarity affects the collection
          </p>
        </div>
      </div>
    </div>
  )
}