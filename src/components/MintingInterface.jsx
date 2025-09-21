import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import ChainSelector from '../components/ChainSelector'
import { Sparkles, DollarSign, Users, Shield } from 'lucide-react'

const chains = [
  { id: 'base', name: 'Base', icon: '🔵', gasEstimate: '$0.50' },
  { id: 'ethereum', name: 'Ethereum', icon: '⟐', gasEstimate: '$25.00' },
  { id: 'polygon', name: 'Polygon', icon: '🟣', gasEstimate: '$0.10' }
]

export default function MintingInterface({ project }) {
  const [collectionData, setCollectionData] = useState({
    name: `${project.projectName} Collection`,
    symbol: 'LMC',
    description: '',
    totalEditions: 1000,
    royalties: 5,
    chain: 'base'
  })
  const [isMinting, setIsMinting] = useState(false)
  const [mintingStep, setMintingStep] = useState('')
  const { dispatch } = useApp()
  const navigate = useNavigate()
  
  const handleInputChange = (field, value) => {
    setCollectionData(prev => ({ ...prev, [field]: value }))
  }
  
  const estimatedCost = {
    base: '$5.50',
    ethereum: '$125.00',
    polygon: '$1.10'
  }[collectionData.chain]
  
  const startMinting = async () => {
    setIsMinting(true)
    
    // Simulate minting process
    const steps = [
      'Uploading metadata to IPFS...',
      'Deploying smart contract...',
      'Minting NFTs...',
      'Finalizing collection...'
    ]
    
    for (let i = 0; i < steps.length; i++) {
      setMintingStep(steps[i])
      await new Promise(resolve => setTimeout(resolve, 2000))
    }
    
    // Create collection
    dispatch({
      type: 'CREATE_COLLECTION',
      payload: {
        projectId: project.projectId,
        ...collectionData
      }
    })
    
    setIsMinting(false)
    navigate('/collections')
  }
  
  if (isMinting) {
    return (
      <div className="card p-8 text-center">
        <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Sparkles className="h-8 w-8 text-accent animate-pulse" />
        </div>
        <h3 className="text-xl font-semibold text-dark-textPrimary mb-2">
          Minting Your Collection
        </h3>
        <p className="text-dark-textSecondary mb-6">{mintingStep}</p>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div className="bg-accent h-2 rounded-full transition-all duration-1000 w-1/2" />
        </div>
        <p className="text-xs text-dark-textSecondary mt-4">
          Please don't close this page. This process may take a few minutes.
        </p>
      </div>
    )
  }
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Collection Configuration */}
      <div className="space-y-6">
        <div className="card p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Sparkles className="h-5 w-5 text-accent" />
            <h3 className="text-lg font-semibold text-dark-textPrimary">Collection Details</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                Collection Name
              </label>
              <input
                type="text"
                value={collectionData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="input w-full"
                placeholder="My Awesome Collection"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                Symbol
              </label>
              <input
                type="text"
                value={collectionData.symbol}
                onChange={(e) => handleInputChange('symbol', e.target.value.toUpperCase())}
                className="input w-full"
                placeholder="MAC"
                maxLength={10}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                Description
              </label>
              <textarea
                value={collectionData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="input w-full h-24 resize-none"
                placeholder="Describe your collection..."
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                  Total Editions
                </label>
                <input
                  type="number"
                  value={collectionData.totalEditions}
                  onChange={(e) => handleInputChange('totalEditions', parseInt(e.target.value))}
                  className="input w-full"
                  min="1"
                  max="10000"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                  Royalties (%)
                </label>
                <input
                  type="number"
                  value={collectionData.royalties}
                  onChange={(e) => handleInputChange('royalties', parseInt(e.target.value))}
                  className="input w-full"
                  min="0"
                  max="10"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Shield className="h-5 w-5 text-accent" />
            <h3 className="text-lg font-semibold text-dark-textPrimary">Blockchain Selection</h3>
          </div>
          
          <ChainSelector
            chains={chains}
            selected={collectionData.chain}
            onSelect={(chain) => handleInputChange('chain', chain)}
          />
        </div>
      </div>
      
      {/* Summary & Minting */}
      <div className="space-y-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">Minting Summary</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-dark-textSecondary" />
                <span className="text-dark-textSecondary">Total NFTs</span>
              </div>
              <span className="text-dark-textPrimary font-medium">
                {collectionData.totalEditions.toLocaleString()}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-dark-textSecondary" />
                <span className="text-dark-textSecondary">Unique Layers</span>
              </div>
              <span className="text-dark-textPrimary font-medium">
                {project.layers?.length || 0}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-dark-textSecondary" />
                <span className="text-dark-textSecondary">Royalties</span>
              </div>
              <span className="text-dark-textPrimary font-medium">
                {collectionData.royalties}%
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4 text-dark-textSecondary" />
                <span className="text-dark-textSecondary">Estimated Cost</span>
              </div>
              <span className="text-dark-textPrimary font-medium">
                {estimatedCost}
              </span>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-accent/10 border border-accent rounded-md">
            <p className="text-accent text-sm">
              💡 Your collection will be deployed to {chains.find(c => c.id === collectionData.chain)?.name} network.
              All metadata will be stored on IPFS for decentralized access.
            </p>
          </div>
        </div>
        
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">Ready to Mint?</h3>
          
          <div className="space-y-4">
            <div className="bg-gray-800 rounded-md p-4">
              <h4 className="font-medium text-dark-textPrimary mb-2">What happens next:</h4>
              <ul className="text-sm text-dark-textSecondary space-y-1">
                <li>• Metadata uploaded to IPFS</li>
                <li>• Smart contract deployed</li>
                <li>• NFTs minted to your wallet</li>
                <li>• Collection ready for listing</li>
              </ul>
            </div>
            
            <button
              onClick={startMinting}
              disabled={!collectionData.name.trim()}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Mint Collection
            </button>
            
            <p className="text-xs text-dark-textSecondary text-center">
              By minting, you agree to pay the associated gas fees and platform costs.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}