import React from 'react'

export default function ChainSelector({ chains, selected, onSelect }) {
  return (
    <div className="space-y-3">
      {chains.map((chain) => (
        <div
          key={chain.id}
          onClick={() => onSelect(chain.id)}
          className={`p-4 rounded-lg border cursor-pointer transition-colors ${
            selected === chain.id
              ? 'border-accent bg-accent/10'
              : 'border-gray-600 hover:border-gray-500'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{chain.icon}</span>
              <div>
                <h4 className="font-medium text-dark-textPrimary">{chain.name}</h4>
                <p className="text-sm text-dark-textSecondary">
                  Estimated gas: {chain.gasEstimate}
                </p>
              </div>
            </div>
            <div className={`w-4 h-4 rounded-full border-2 ${
              selected === chain.id
                ? 'border-accent bg-accent'
                : 'border-gray-500'
            }`}>
              {selected === chain.id && (
                <div className="w-full h-full rounded-full bg-white transform scale-50" />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}