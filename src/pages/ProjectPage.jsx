import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import LayerExtractor from '../components/LayerExtractor'
import RarityConfigurator from '../components/RarityConfigurator'
import MintingInterface from '../components/MintingInterface'
import { ArrowLeft, Layers, Settings, Sparkles } from 'lucide-react'

export default function ProjectPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const [activeTab, setActiveTab] = useState('extract')
  
  const project = state.currentProject || state.projects.find(p => p.projectId === id)
  
  useEffect(() => {
    if (id && !state.currentProject) {
      dispatch({ type: 'SET_CURRENT_PROJECT', payload: id })
    }
  }, [id, state.currentProject, dispatch])
  
  useEffect(() => {
    if (project?.extractionStatus === 'completed' && activeTab === 'extract') {
      setActiveTab('rarity')
    }
  }, [project?.extractionStatus, activeTab])
  
  if (!project) {
    return (
      <div className="text-center py-12">
        <p className="text-dark-textSecondary">Project not found</p>
        <button onClick={() => navigate('/')} className="btn-primary mt-4">
          Go Home
        </button>
      </div>
    )
  }
  
  const tabs = [
    {
      id: 'extract',
      name: 'Extract Layers',
      icon: Layers,
      disabled: false
    },
    {
      id: 'rarity',
      name: 'Configure Rarity',
      icon: Settings,
      disabled: project.extractionStatus !== 'completed'
    },
    {
      id: 'mint',
      name: 'Mint Collection',
      icon: Sparkles,
      disabled: project.extractionStatus !== 'completed' || !project.layers?.length
    }
  ]
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/')}
          className="btn-secondary p-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-dark-textPrimary">{project.projectName}</h1>
          <p className="text-dark-textSecondary">
            Created {new Date(project.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="border-b border-gray-700">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            const isDisabled = tab.disabled
            
            return (
              <button
                key={tab.id}
                onClick={() => !isDisabled && setActiveTab(tab.id)}
                disabled={isDisabled}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  isActive
                    ? 'border-accent text-accent'
                    : isDisabled
                    ? 'border-transparent text-gray-500 cursor-not-allowed'
                    : 'border-transparent text-dark-textSecondary hover:text-dark-textPrimary hover:border-gray-600'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.name}</span>
              </button>
            )
          })}
        </nav>
      </div>
      
      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'extract' && <LayerExtractor project={project} />}
        {activeTab === 'rarity' && <RarityConfigurator project={project} />}
        {activeTab === 'mint' && <MintingInterface project={project} />}
      </div>
    </div>
  )
}