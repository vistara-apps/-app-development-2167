import React from 'react'
import { ExternalLink, Users, DollarSign, Calendar } from 'lucide-react'

export default function CollectionCard({ collection }) {
  const project = React.useMemo(() => {
    // In a real app, you'd fetch this from your state or API
    return {
      projectName: collection.collectionName.replace(' Collection', ''),
      artworkFileUrl: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=300&h=300&fit=crop'
    }
  }, [collection])
  
  const chainIcons = {
    base: '🔵',
    ethereum: '⟐',
    polygon: '🟣'
  }
  
  return (
    <div className="card p-6 hover:border-accent transition-colors group">
      <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden mb-4">
        <img
          src={project.artworkFileUrl}
          alt={collection.collectionName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
      </div>
      
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-dark-textPrimary group-hover:text-accent transition-colors">
              {collection.collectionName}
            </h3>
            <p className="text-sm text-dark-textSecondary">{collection.symbol}</p>
          </div>
          <span className="text-lg">{chainIcons[collection.chain]}</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2 text-dark-textSecondary">
            <Users className="h-4 w-4" />
            <span>{collection.mintedCount.toLocaleString()}</span>
          </div>
          <div className="flex items-center space-x-2 text-dark-textSecondary">
            <DollarSign className="h-4 w-4" />
            <span>{collection.royalties}% royalty</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-dark-textSecondary">
          <Calendar className="h-3 w-3" />
          <span>{new Date(collection.createdAt).toLocaleDateString()}</span>
        </div>
        
        <div className="pt-3 border-t border-gray-700">
          <div className="flex space-x-2">
            <button className="btn-primary flex-1 text-sm">
              View Collection
            </button>
            <button className="btn-secondary p-2">
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}