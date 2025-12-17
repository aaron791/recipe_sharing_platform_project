import React, { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import Image from 'next/image'

type Recipes = {
    id: string,
    image_url: string | null
}

export default function RecipeImageUpload({
    url,
    height,
    width,
    onUpload,
}: {
    url: Recipes['image_url']
    height: number
    width: number
    onUpload: (url: string) => void
}) {
    const supabase = createClient()
    const [imageUrl, setImageUrl] = useState<Recipes['image_url']>(url)
    const [uploading, setUploading] = useState(false)

    useEffect(() => {
        if (url) setImageUrl(url)
    }, [url])

    const uploadImage: React.ChangeEventHandler<HTMLInputElement> = async (event) => {
        try {
            setUploading(true)

            if (!event.target.files || event.target.files.length === 0) {
                throw new Error('You must select an image to upload.')
            }

            const file = event.target.files[0]
            const fileExt = file.name.split('.').pop()
            const filePath = `images/recipe-${Math.random()}-${Date.now()}.${fileExt}`

            let { error: uploadError, data } = await supabase.storage
                .from('rezeptImg')
                .upload(filePath, file)

            if (uploadError) {
                throw uploadError
            }

            if (!data) {
                throw new Error('Failed to upload image.')
            }

            const { data: urlData } = supabase.storage
                .from('rezeptImg')
                .getPublicUrl(data.path)

            if (!urlData.publicUrl) {
                throw new Error('Failed to get public URL for the image.')
            }

            onUpload(urlData.publicUrl)
            setImageUrl(urlData.publicUrl)
        } catch (error) {
            alert('Error uploading image!')
            console.log('Error uploading image:', error)
        } finally {
            setUploading(false)
        }
    }

    return (
        <>
            {imageUrl ? (

                    <Image
                    width={width}
                    height={height}
                    src={imageUrl}
                    alt="Recipe Image"
                    className="relative w-full h-96 mx-auto py-4 max-w-6xl max-h-96 rounded"
                    style={{ objectFit: "cover" }}
                />
            ) : (
                <div className="">
                    Lade ein Bild für dein Rezept hoch:

                    <div className="flex items-center justify-center">
                        <label
                            className="button primary bg-slate-300 border-2 w-full h-72 flex items-center justify-center"
                            htmlFor="single"
                        >
                            {uploading ? 'Uploading ...' : 'Upload'}
                        </label>
                        <input
                            style={{
                                visibility: 'hidden',
                                position: 'absolute',
                            }}
                            type="file"
                            id="single"
                            accept="image/*"
                            onChange={uploadImage}
                            disabled={uploading}
                        />
                    </div>
                </div>
            )}
        </>
    );

}