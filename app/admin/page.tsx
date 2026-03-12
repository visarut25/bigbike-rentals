"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const handleUpload = async () => {
    if (!image) return;

    const fileName = Date.now() + "-" + image.name;

    // upload image
    const { error: uploadError } = await supabase.storage
      .from("bikes")
      .upload(fileName, image);

    // if (uploadError) {
    //   alert("Upload failed");
    //   return;
    // }
    if (uploadError) {
        console.log(uploadError);
        alert(uploadError.message);
        return;
      }

    const imageUrl =
      `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/bikes/` +
      fileName;

    // save to database
    const { error } = await supabase.from("bikes").insert([
      {
        name,
        price,
        description,
        image: imageUrl,
        status: 1
      },
    ]);

    // if (error) {
    //   alert("Save failed");
    if (error) {
        console.log(error);
        alert(error.message);
        return;
    } else {
      alert("Bike added!");
      setName("");
      setPrice("");
      setDescription("");
      setStatus("");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Add Bike</h1>

      <input
        placeholder="Bike name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Price per day"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <br />
      <br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />
      <br />

      <input
        type="file"
        onChange={(e) => setImage(e.target.files?.[0] || null)}
      />

      <br />
      <br />

      <button onClick={handleUpload}>Upload Bike</button>
    </div>
  );
}