import { useForm } from "../hooks/useForm";

type FormData = {
  name: string;
  email: string;
};

export default function MyForm() {
  const { values, errors, register, reset } = useForm<FormData>({
    name: "",
    email: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!values.name || !values.email) {
      alert("Please fill all required fields.");
      return;
    }

    alert("Submitted: " + JSON.stringify(values, null, 2));
    reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input {...register("name", { required: true })} placeholder="Name" />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
      </div>

      <div>
        <input {...register("email", { required: true })} placeholder="Email" />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
      </div>

      <button type="submit">Submit</button>
      <button type="button" onClick={reset}>Reset</button>
    </form>
  );
}
