import Button from "../../../components/ui/Button";
import { Plus } from "lucide-react";

interface AddCategoryButtonProps {
  openModal: () => void;
}

export default function AddCategoryButton({
  openModal,
}: AddCategoryButtonProps) {
  return (
    <Button className="whitespace-nowrap" onClick={openModal}>
      <div className="flex items-center justify-center gap-1">
        <Plus size={20} color="white" strokeWidth={2} aria-hidden="true" />
        <span className="text-sm tracking-wide">Add Category</span>
      </div>
    </Button>
  );
}
