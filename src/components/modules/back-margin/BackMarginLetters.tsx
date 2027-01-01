"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FormField, TextField } from "@/components/shared/FormField";
import { clientApi } from "@/lib/client-api";

/** Back margin letter upload (multipart, proxy হয়ে backend-এ যায়)। */
export function BackMarginLetterUpload() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [busy, setBusy] = useState(false);

    const upload = async () => {
        if (!file) return toast.error("আগে letter file select করো।");
        const formData = new FormData();
        formData.append("file", file);
        if (title) formData.append("title", title);
        setBusy(true);
        const res = await clientApi("/back-margin/letters", {
            method: "POST",
            body: formData,
        });
        setBusy(false);
        if (res.error) return toast.error(res.error);
        toast.success("Letter uploaded.");
        setFile(null);
        setTitle("");
        router.refresh();
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Letter Upload</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap items-end gap-3">
                    <TextField label="Title" name="title" value={title} onChange={setTitle} placeholder="Letter title" />
                    <FormField label="Letter File (PDF)">
                        <Input
                            type="file"
                            accept=".pdf,image/*"
                            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                        />
                    </FormField>
                    <Button onClick={upload} disabled={busy}>
                        {busy ? "Uploading..." : "Upload Letter"}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
