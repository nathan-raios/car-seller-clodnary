'use client';

import React, { useState } from 'react';
import { CldUploadWidget } from 'next-cloudinary';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

interface ImageUploadProps {
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
}

export default function ImageUpload({
  images,
  onChange,
  maxImages = 10,
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);

  const handleUploadSuccess = (result: any) => {
    const newImage = result.info.secure_url;
    if (images.length < maxImages) {
      onChange([...images, newImage]);
      toast.success('Image ajoutée avec succès');
    } else {
      toast.error(`Maximum ${maxImages} images autorisées`);
    }
    setUploading(false);
  };

  const handleRemoveImage = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
    toast.success('Image supprimée');
  };

  const moveImage = (fromIndex: number, toIndex: number) => {
    const newImages = [...images];
    const [movedImage] = newImages.splice(fromIndex, 1);
    newImages.splice(toIndex, 0, movedImage);
    onChange(newImages);
  };

  return (
    <div className="space-y-4">
      {/* Upload Button */}
      <CldUploadWidget
        uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
        options={{
          maxFiles: 1,
          resourceType: 'image',
          clientAllowedFormats: ['jpg', 'jpeg', 'png', 'webp'],
          maxFileSize: 5000000, // 5MB
          folder: 'autoprestige',
          transformation: [
            { width: 1920, height: 1080, crop: 'limit' },
            { quality: 'auto' },
            { fetch_format: 'auto' },
          ],
        }}
        onUpload={(result) => {
          setUploading(true);
        }}
        onSuccess={handleUploadSuccess}
        onError={(error) => {
          console.error('Upload error:', error);
          toast.error("Erreur lors de l'upload");
          setUploading(false);
        }}
      >
        {({ open }) => (
          <Button
            type="button"
            variant="outline"
            onClick={() => open()}
            disabled={images.length >= maxImages || uploading}
            fullWidth
          >
            <Upload className="h-5 w-5 mr-2" />
            {uploading
              ? 'Upload en cours...'
              : `Ajouter des images (${images.length}/${maxImages})`}
          </Button>
        )}
      </CldUploadWidget>

      {/* Images Grid */}
      {images.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence>
            {images.map((image, index) => (
              <motion.div
                key={image}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative aspect-video rounded-lg overflow-hidden bg-dark-800 group"
              >
                <Image
                  src={image}
                  alt={`Image ${index + 1}`}
                  fill
                  className="object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="h-10 w-10 rounded-full bg-error flex items-center justify-center hover:bg-error-dark transition-colors"
                    title="Supprimer"
                  >
                    <X className="h-5 w-5 text-white" />
                  </button>

                  {/* Move Left */}
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => moveImage(index, index - 1)}
                      className="h-10 w-10 rounded-full bg-dark-700 flex items-center justify-center hover:bg-dark-600 transition-colors"
                      title="Déplacer à gauche"
                    >
                      ←
                    </button>
                  )}

                  {/* Move Right */}
                  {index < images.length - 1 && (
                    <button
                      type="button"
                      onClick={() => moveImage(index, index + 1)}
                      className="h-10 w-10 rounded-full bg-dark-700 flex items-center justify-center hover:bg-dark-600 transition-colors"
                      title="Déplacer à droite"
                    >
                      →
                    </button>
                  )}
                </div>

                {/* Primary Badge */}
                {index === 0 && (
                  <div className="absolute top-2 left-2 bg-gradient-gold px-2 py-1 rounded-md text-xs font-semibold text-white">
                    Principale
                  </div>
                )}

                {/* Index */}
                <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded-md text-xs text-white">
                  {index + 1}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="border-2 border-dashed border-dark-700 rounded-lg p-12 text-center">
          <ImageIcon className="h-12 w-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">Aucune image ajoutée</p>
          <p className="text-sm text-gray-500 mt-2">
            Cliquez sur le bouton ci-dessus pour ajouter des images
          </p>
        </div>
      )}

      {/* Info */}
      <div className="text-sm text-gray-500 space-y-1">
        <p>• La première image sera utilisée comme image principale</p>
        <p>• Formats acceptés : JPG, PNG, WEBP</p>
        <p>• Taille maximale : 5 MB par image</p>
        <p>• Utilisez les flèches pour réorganiser les images</p>
      </div>
    </div>
  );
}