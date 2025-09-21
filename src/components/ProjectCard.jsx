import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Layers, CheckCircle, Clock } from 'lucide-react'

export default function ProjectCard({ project }) {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }
  
  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Ready'
      case 'pending':
        return 'Processing'
      default:
        return 'Unknown'
    }
  }
  
  return (
    <Link to={`/project/${project.projectId}`} className="group">
      <div className="card p-6 hover:border-accent transition-colors">
        <div className="aspect-square bg-gray-800 rounded-md mb-4 overflow-hidden">
          {project.artworkFileUrl ? (
            <img
              src={project.artworkFileUrl}
              alt={project.projectName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Layers className="h-12 w-12 text-gray-600" />
            </div>
          )}
        </div>
        
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-dark-textPrimary group-hover:text-accent transition-colors">
            {project.projectName}
          </h3>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2 text-dark-textSecondary">
              {getStatusIcon(project.extractionStatus)}
              <span>{getStatusText(project.extractionStatus)}</span>
            </div>
            <div className="flex items-center space-x-2 text-dark-textSecondary">
              <Layers className="h-4 w-4" />
              <span>{project.layers?.length || 0} layers</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-xs text-dark-textSecondary">
            <Calendar className="h-3 w-3" />
            <span>{new Date(project.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}