import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useCreateThread } from "../hook/use-create-thread";
import { useAuthStore } from "@/features/auth/stores/auth-store";
import { Input } from "@/components/ui/input";
import { Bold, ItalicIcon, LockIcon } from "lucide-react";
import { Link } from "react-router";
import React, { useState } from "react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit
    from "@tiptap/starter-kit";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import { Combobox, ComboboxChip, ComboboxChips, ComboboxContent, ComboboxEmpty, ComboboxItem, ComboboxList, ComboboxValue, useComboboxAnchor } from "@/components/ui/combobox";
import { useTags } from "@/features/tag/hook/use-tags";
import { Button } from "@/components/ui/button";
import { Placeholder } from "@tiptap/extensions";
import { useCategories } from "@/features/category/hook/use-categories";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CategoryData {
    id: number;
    parent_id: number | null;
    name: string;
    slug: string;
    description: string;
    sort_order: number;
    is_private: boolean;
    icon_url: string;
}

interface CreateThreadProps extends React.ComponentProps<"div"> {
    categoryId?: number | null;
}


const threadSchema = z.object({
    title: z.string().min(5).max(100),
    slug: z.string().min(5).max(100),
    content: z.string().min(10),
    category_id: z.number(),
    attachments: z.array(z.instanceof(File)).optional(),
    tag_ids: z.array(z.number()).optional(),
});

type ThreadFormData = z.infer<typeof threadSchema>;

export function CreateThread({ categoryId, ...props }: CreateThreadProps) {
    const [isFormOpen, setIsFormOpen] = React.useState(false);

    console.log("CreateThread component rendered with categoryId:", categoryId)

    const form = useForm<ThreadFormData>({
        resolver: zodResolver(threadSchema),
        defaultValues: {
            title: "",
            slug: "",
            content: "",
            category_id: categoryId!,
            attachments: [],
            tag_ids: []
        }
    });

    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: "Apa yang kamu pikirkan?"
            })
        ],
        onUpdate: ({ editor }) => {
            console.log("Editor content updated:", editor.getHTML());
            form.setValue("content", editor.getHTML(), { shouldDirty: true });
        }
    })

    const tiptapState = useEditorState({
        editor,

        selector: ({ editor }) => ({
            isBold: editor.isActive("bold"),
            isItalic: editor.isActive("italic"),
            isCode: editor.isActive("code")
        })
    })

    const createThreadMutation = useCreateThread();

    const onSubmit = async (data: ThreadFormData) => {
        console.log("Submitting thread data:", data); // Log the data being submitted for debugging
        createThreadMutation.mutate(data, {
            onSuccess: (response) => {
                console.log("Thread created successfully:", response);
            },
            onError: (error) => {
                console.error("Failed to create thread:", error);
            }
        });
    }

    let userState = {
        token: null as string | null,
        user: null as any
    }

    useAuthStore((state) => {
        userState.token = state.token;
        userState.user = state.user;
    });

    const [searchTag, setSearchTag] = useState("");

    const tags = useTags();

    const tagItems = tags.data?.filter(
        (tag: { name: string }) => tag.name.toLowerCase().includes(searchTag.toLowerCase())
    ).map((tag: { id: number; name: string }) => ({
        value: tag.id,
        label: tag.name,
    })) || [];

    const categoriesQuery = useCategories();

    const categories = categoriesQuery.data?.pages.flatMap((page: { data: CategoryData[] }) => page.data) || [];;

    const selectCategories = categories.map((category: { id: number; name: string }) => ({
        value: category.id,
        label: category.name,
    }));

    if (!userState.token) {
        return (
            <div className="flex items-center gap-3 p-4 border bg-gray-100/30 border-primary-200">
                <figure className="w-12 h-12 shrink-0 p-2 bg-gray-200 rounded-md flex items-center justify-center">
                    <LockIcon className="size-5" />
                </figure>
                <div className="space-y-1 block w-full">
                    <Input placeholder="Login to create a thread" disabled className="cursor-not-allowed rounded-none py-3" />
                    <p className="text-sm text-gray-400">
                        Click <Link to="/auth/login" className="text-primary-600">here</Link> to login
                    </p>
                </div>
            </div>
        );
    }

    if (!editor) {
        console.log("Editor is not ready yet...");
        return null;
    }

    const anchor = useComboboxAnchor();



    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-3 p-4 border bg-gray-100/30 border-primary-200">
            <figure>
                <img src={userState.user?.avatar} alt="Avatar" className="w-12 h-12 shrink-0 rounded-md" />
            </figure>
            <div className="w-full space-y-3">
                <Controller control={form.control} name="title" render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="w-full">
                        <Input {...field} 
                        onFocusCapture={() => setIsFormOpen(true)} 
                        placeholder="Buat thread baru..." 
                        className={cn("rounded-sm py-3")} 
                        onFocus={() => setIsFormOpen(true)} />
                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )} />

                {isFormOpen && (
                    <div className="space-y-3">

                        <Controller control={form.control} name="slug" render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid} className="w-full">
                                <Input {...field} id="slug" placeholder="slug" className={cn("rounded-sm")} />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )} />

                        <Controller control={form.control} name="category_id" render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid} className="w-full">
                                <Select value={field.value} onValueChange={field.onChange} items={selectCategories}>
                                    <SelectTrigger className="w-full max-w-48">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Kategori</SelectLabel>
                                            {categories.map((category: { id: number; name: string }) => (
                                                <SelectItem key={category.id} value={category.id}>
                                                    {category.name}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )} />

                        <Controller control={form.control} name="content" render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid} className="w-full">
    
    
                                <ToggleGroup variant="outline">
                                    <ToggleGroupItem value="bold"
                                        onPressedChange={() =>
                                            editor
                                                ?.chain()
                                                .focus()
                                                .toggleBold()
                                                .run()
                                        }
                                        pressed={tiptapState.isBold}
                                    >
                                        <Bold />
                                    </ToggleGroupItem>
                                    <ToggleGroupItem value="italic"
                                        onPressedChange={() =>
                                            editor
                                                ?.chain()
                                                .focus()
                                                .toggleItalic()
                                                .run()
                                        }
                                        pressed={tiptapState.isItalic}
                                    >
                                        <ItalicIcon />
                                    </ToggleGroupItem>
                                    <ToggleGroupItem value="code"
                                        onPressedChange={() =>
                                            editor
                                                ?.chain()
                                                .focus()
                                                .toggleCodeBlock()
                                                .run()
                                        }
                                        pressed={tiptapState.isCode}
                                    >
                                        <code>Code</code>
                                    </ToggleGroupItem>
                                </ToggleGroup>
                                <EditorContent value={field.value} onChange={field.onChange} editor={editor} />
    
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )} />
                        <Controller control={form.control} name="tag_ids" render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid} className="w-full">
                                <FieldLabel htmlFor="tags">Tags</FieldLabel>
                                <Combobox
                                    items={tagItems}
                                    multiple
                                    onValueChange={(value) => {
                                        field.onChange(value);
                                    }}
                                >
                                    <ComboboxChips ref={(anchor)}
                                    className={cn("rounded-none")}
                                    >
                                        { field?.value?.length === 0 && (
                                            <span className="text-gray-400">Pilih Tag ...</span>
                                        )}

                                        <ComboboxValue>
                                            {( values ) => (
                                                <React.Fragment>
                                                    {values.map((value: number) => (
                                                        <ComboboxChip key={value}>
                                                            {tagItems.find((item:{value:number, label:string}) => item.value === value)?.label}
                                                        </ComboboxChip>
                                                    ))}
                                                </React.Fragment>
                                            )}
                                        </ComboboxValue>
                                    </ComboboxChips>
                                        
                                    <ComboboxContent anchor={anchor}>                      
                                        <Input 
                                            value={searchTag}
                                            onChange={(e) => setSearchTag(e.target.value)}
                                            className={cn("rounded-none", "rounded-t-md", "border-none", "focus-visible:border-none", "focus-visible:outline-none", "focus-visible:ring-0" )}
                                            placeholder="Cari Tag ..."/>  
                                        <ComboboxList className={cn("max-h-60", "overflow-y-auto", "rounded-b-md", "border", "border-t-0")}>
                                            {tagItems.map((item:{value:number, label:string}) => (
                                                <ComboboxItem key={item.value} value={item.value}>
                                                    {item.label}
                                                </ComboboxItem>
                                            ))}
                                        </ComboboxList>

                                        <ComboboxEmpty>
                                            Tidak ada tag ditemukan.
                                        </ComboboxEmpty>

                                    </ComboboxContent>

                                </Combobox>
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )} />

                        <Controller control={form.control} name="attachments" render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid} className="w-full">
                                <FieldLabel htmlFor="attachments">Attachments</FieldLabel>
                                <Input 
                                    id="attachments"
                                    type="file" 
                                    multiple
                                    onChange={(e) => {
                                        const files = Array.from(e.target.files || []);

                                        console.log("Selected files:", files); // Log the selected files for debugging

                                        field.onChange(files);
                                    }} 
                                    className={cn("rounded-sm")} 
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )} />

                        <Button type="submit" className={cn("w-full", "rounded-sm")}>
                            Buat Thread
                        </Button>
                    </div>
                )}
                

            </div>
        </form>
    );
}