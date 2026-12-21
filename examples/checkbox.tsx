import { Checkbox } from "@/components/ui/checkbox";
export default function Tasks() {
  return (
    <div className="tasks">
      {["Design review", "Publish notes"].map((label, i) => (
        <label key={label}>
          <Checkbox defaultChecked={i === 0} />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
}
