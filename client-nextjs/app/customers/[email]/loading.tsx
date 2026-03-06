import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex justify-center items-center h-48">
      <LoaderCircle className="animate-spin w-8 h-8 text-gray-400" />
    </div>
  );
}
