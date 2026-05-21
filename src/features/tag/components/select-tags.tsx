import { Combobox } from "@/components/ui/combobox";
import { useTags } from "../hook/use-tags";



export function SelectTags({
    ...props
}: React.ComponentProps<"select">)
{
    const tags = useTags();

    const tagItems = tags.data?.map((tag:{
        id: number;
        name: string;
    }) => ({
        value: tag.id,
        label: tag.name,
    })) || [];

    return (
        <Combobox
        items={tagItems}
        multiple
        >

        </Combobox>
    )
}