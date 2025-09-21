import React from 'react'
import { useApp } from '../context/AppContext'
import CollectionCard from '../components/CollectionCard'
import { Collection, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CollectionsPage() {
  const { state } = useApp()
  
  if (state.collections.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
          <Collection className="h-8 w-8 text-dark-textSecondary" />
        </div>
        <h2 className="text-2xl font-semibold text-dark-textPrimary mb-2">
          No Collections Yet
        </h2>
        <p className="text-dark-textSecondary mb-6 max-w-md mx-auto">
          Start by uploading your layered artwork and creating your first NFT collection.
        </p>
        <Link to="/" className="btn-primary">
          <Plus className="h-4 w-4 mr-2" />
          Create Collection
        </Link>
      </div>
    )
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-textPrimary">Your Collections</h1>
          <p className="text-dark-textSecondary">
            {state.collections.length} collection{state.collections.length !== 1 ? 's' : ''} created
          </p>
        </div>
        <Link to="/" className="btn-primary">
          <Plus className="h-4 w-4 mr-2" />
          New Collection
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.collections.map((collection) => (
          <CollectionCard key={collection.collectionId} collection={collection} />
        ))}
      </div>
    </div>
  )
}