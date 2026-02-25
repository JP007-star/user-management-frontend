import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {

  const { register, handleSubmit } = useForm();
  const { login } = useAuth();

  const onSubmit = async (data: any) => {
    console.log(data);
    login("ADMIN");
    toast.success("Logged in");
  };

  return (
    <div className="flex h-screen items-center justify-center">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-6 border rounded w-80 space-y-3"
      >
        <h2 className="text-xl font-bold">Login</h2>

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

        <button className="bg-blue-500 text-white w-full p-2">
          Login
        </button>
      </form>

    </div>
  );
}