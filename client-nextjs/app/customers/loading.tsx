import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex justify-center items-center h-48">
      <LoaderCircle className="animate-spin" />
    </div>
  );
}
