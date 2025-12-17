"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../../utils/supabase/client";

const DeleteButton = ({ rezeptId, rezeptUrl }: { rezeptId: number, rezeptUrl: string }) => {
  const supabase = createClient();
  const router = useRouter();


  const handleDelete = async () => {
    const isConfirmed = confirm(
      "Sind Sie sicher, dass Sie dieses Rezept löschen möchten?"
    );

    // Delete the rezept
    if (isConfirmed) {

      if (rezeptUrl) {
        const fileName = 'images/' + rezeptUrl.substring(rezeptUrl.lastIndexOf('/') + 1);

        if (fileName != "images/default_image.jpg") {
          const { data: deleteImage, error: deleteError } = await supabase
            .storage
            .from('rezeptImg')
            .remove([fileName]);

          if (deleteError) {
            alert("failed to delete please try again later");
            return;
          }
        }
      }



      const { error: deleteTableEntryError } = await supabase
        .from("rezepte")
        .delete()
        .eq("id", rezeptId);

      if (!deleteTableEntryError && isConfirmed) {
        // Redirect to dashboard
        router.push("/dashboard");
      }
    }
  };

  return (
    <button
      className="flex-1 px-2 py-1 bg-red-500 hover:bg-red-700 text-white text-lg rounded-md flex items-center justify-center"
      onClick={handleDelete}
    >
      &#128465;
    </button>
  );
};

export default DeleteButton;
