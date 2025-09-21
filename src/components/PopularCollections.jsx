import React from 'react'
import { TrendingUp } from 'lucide-react'

const popularCollections = [
  {
    id: 1,
    name: 'Pixel Punks',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=100&h=100&fit=crop&crop=face',
    floor: '0.5 ETH',
    change: '+12%'
  },
  {
    id: 2,
    name: 'Abstract Apes',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop',
    floor: '0.3 ETH',
    change: '+8%'
  },
  {
    id: 3,
    name: 'Cosmic Cats',
    image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=100&h=100&fit=crop&crop=face',
    floor: '0.2 ETH',
    change: '+15%'
  }
]

export default function PopularCollections() {
  return (
    <div className="card p-6">
      <div className="flex items-center space-x-2 mb-4">
        <TrendingUp className="h-5 w-5 text-accent" />
        <h3 className="text-lg font-semibold text-dark-textPrimary">Popular Collections</h3>
      </div>
      
      <div className="space-y-4">
        {popularCollections.map((collection) => (
          <div key={collection.id} className="flex items-center space-x-3">
            <img
              src={collection.image}
              alt={collection.name}
              className="w-12 h-12 rounded-md object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-dark-textPrimary truncate">
                {collection.name}
              </p>
              <p className="text-xs text-dark-textSecondary">
                Floor: {collection.floor}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-green-500 font-medium">
                {collection.change}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}