import React, { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Upload, FileImage, X } from 'lucide-react'

export default function UploadDropzone() {
  const [isDragOver, setIsDragOver] = useState(false)
  const [file, setFile] = useState(null)
  const [projectName, setProjectName] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const { dispatch } = useApp()
  const navigate = useNavigate()
  
  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])
  
  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])
  
  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = Array.from(e.dataTransfer.files)
    const imageFile = files.find(file => file.type.startsWith('image/'))
    
    if (imageFile) {
      setFile(imageFile)
      if (!projectName) {
        setProjectName(imageFile.name.replace(/\.[^/.]+$/, ''))
      }
    }
  }, [projectName])
  
  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      setFile(selectedFile)
      if (!projectName) {
        setProjectName(selectedFile.name.replace(/\.[^/.]+$/, ''))
      }
    }
  }
  
  const handleUpload = async () => {
    if (!file || !projectName.trim()) return
    
    setIsUploading(true)
    
    // Simulate file upload
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const fileUrl = URL.createObjectURL(file)
    
    dispatch({
      type: 'CREATE_PROJECT',
      payload: {
        name: projectName.trim(),
        fileUrl: fileUrl
      }
    })
    
    // Navigate to project page
    const projectId = `project-${Date.now()}`
    navigate(`/project/${projectId}`)
  }
  
  const removeFile = () => {
    setFile(null)
    setProjectName('')
  }
  
  return (
    <div className="space-y-4">
      {!file ? (
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragOver
              ? 'border-accent bg-accent/10'
              : 'border-gray-600 hover:border-gray-500'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <Upload className="h-12 w-12 text-dark-textSecondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-dark-textPrimary mb-2">
            Upload Layered Artwork
          </h3>
          <p className="text-dark-textSecondary mb-4">
            Drag and drop your layered image file here, or click to browse
          </p>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="btn-secondary cursor-pointer inline-block"
          >
            Choose File
          </label>
          <p className="text-sm text-dark-textSecondary mt-4">
            Supports PNG, SVG, PSD (with layers)
          </p>
        </div>
      ) : (
        <div className="card p-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <FileImage className="h-12 w-12 text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-lg font-medium text-dark-textPrimary mb-2">
                Selected File
              </h4>
              <p className="text-dark-textSecondary mb-4">{file.name}</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                    Project Name
                  </label>
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="input w-full"
                    placeholder="Enter project name"
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={handleUpload}
                    disabled={!projectName.trim() || isUploading}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isUploading ? 'Creating Project...' : 'Create Project'}
                  </button>
                  <button
                    onClick={removeFile}
                    className="btn-secondary"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}