import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function RegisterPage() {

  const { register, handleSubmit } = useForm();

  const onSubmit = async (data: any) => {
    console.log(data);
    toast.success("Registered successfully");
  };

  return (
    <div className="flex h-screen items-center justify-center">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-6 border rounded w-80 space-y-3"
      >
        <h2 className="text-xl font-bold">Register</h2>

        <input
          {...register("name")}
          placeholder="Name"
          className="border p-2 w-full"
        />

        <input
          {...register("email")}
          placeholder="Email"
          className="border p-2 w-full"
        />

        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
        />

        <button className="bg-green-600 text-white w-full p-2">
          Register
        </button>
      </form>

    </div>
  );
}