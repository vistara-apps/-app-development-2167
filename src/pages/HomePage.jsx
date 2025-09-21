import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import UploadDropzone from '../components/UploadDropzone'
import ProjectCard from '../components/ProjectCard'
import PopularCollections from '../components/PopularCollections'
import { Plus, Sparkles } from 'lucide-react'

export default function HomePage() {
  const { state } = useApp()
  
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-dark-textPrimary">
          Effortlessly turn layered art into
          <span className="text-accent block">NFT collections</span>
        </h1>
        <p className="text-lg text-dark-textSecondary max-w-2xl mx-auto">
          Upload your layered artwork, configure rarity, and mint professional NFT collections 
          without any coding knowledge.
        </p>
      </div>
      
      {/* Upload Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Plus className="h-5 w-5 text-accent" />
              <h2 className="text-xl font-semibold text-dark-textPrimary">Create New Project</h2>
            </div>
            <UploadDropzone />
          </div>
        </div>
        
        <div className="space-y-6">
          <PopularCollections />
          
          <div className="card p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="h-5 w-5 text-accent" />
              <h3 className="text-lg font-semibold text-dark-textPrimary">Quick Stats</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-dark-textSecondary">Projects Created</span>
                <span className="text-dark-textPrimary font-medium">{state.projects.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-textSecondary">Collections Minted</span>
                <span className="text-dark-textPrimary font-medium">{state.collections.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-textSecondary">Subscription</span>
                <span className="text-accent font-medium">{state.user.subscriptionTier}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Recent Projects */}
      {state.projects.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-dark-textPrimary">Recent Projects</h2>
            <Link to="/collections" className="text-accent hover:text-purple-400 transition-colors">
              View all →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.projects.slice(0, 6).map((project) => (
              <ProjectCard key={project.projectId} project={project} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}